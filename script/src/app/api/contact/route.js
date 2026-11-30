import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { DEFAULT_CONTACT_EMAIL } from '@/data/portfolioData';
import { getTranslations } from '@/data/translations';
import {
  buildContactMailtoUrl,
  CONTACT_LIMITS,
  ContactErrorCode,
  getContactErrorMessage,
  validateContactPayload,
} from '@/lib/contactValidation';
import { checkRateLimit } from '@/lib/rateLimit';

/**
 * Extracts a normalized client identifier from incoming HTTP headers.
 *
 * @param {Request} request - Incoming Fetch API request.
 * @returns {string} Best-effort client IP address or 'anonymous'.
 */
function resolveClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  return request.headers.get('x-real-ip')?.trim() || 'anonymous';
}

/**
 * Detects a preferred supported locale from the request Accept-Language header.
 *
 * @param {Request} request - Incoming Fetch API request.
 * @returns {string} Supported locale code ('pt-BR', 'en', or 'es').
 */
function resolveHeaderLocale(request) {
  const header = (request.headers.get('accept-language') || '').toLowerCase();
  if (header.startsWith('en')) return 'en';
  if (header.startsWith('es')) return 'es';
  return 'pt-BR';
}

/**
 * Builds a consistent JSON error response from a ContactErrorCode descriptor.
 *
 * @param {{ id: number, code: string, status: number }} descriptor - Structured error descriptor.
 * @param {string} locale - Target response locale.
 * @param {Record<string, string>} [fieldErrors={}] - Optional per-field error messages.
 * @param {Record<string, string>} [extraHeaders={}] - Optional additional HTTP response headers.
 * @returns {NextResponse} Formatted JSON error response.
 */
function errorResponse(descriptor, locale, fieldErrors = {}, extraHeaders = {}) {
  return NextResponse.json(
    {
      ok: false,
      error: {
        id: descriptor.id,
        code: descriptor.code,
        message: getContactErrorMessage(descriptor.code, locale),
        fieldErrors,
      },
    },
    {
      status: descriptor.status,
      headers: extraHeaders,
    }
  );
}

/**
 * Handles portfolio contact submissions via POST /api/contact.
 * Enforces per-IP rate limiting, payload byte limits, JSON parsing,
 * field validation, text sanitization, and mailto link generation.
 *
 * @param {Request} request - Incoming HTTP POST request.
 * @returns {Promise<NextResponse>} Structured JSON response (200, 400, 413, or 429).
 */
export async function POST(request) {
  const headerLocale = resolveHeaderLocale(request);
  const clientIp = resolveClientIp(request);

  const quota = checkRateLimit(clientIp);
  if (!quota.allowed) {
    return errorResponse(
      ContactErrorCode.RATE_LIMIT_EXCEEDED,
      headerLocale,
      {},
      { 'Retry-After': String(quota.retryAfterSeconds) }
    );
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, 'utf8') > CONTACT_LIMITS.maxBodyBytes) {
    return errorResponse(ContactErrorCode.PAYLOAD_TOO_LARGE, headerLocale);
  }

  let parsedBody;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return errorResponse(ContactErrorCode.INVALID_JSON, headerLocale);
  }

  if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
    return errorResponse(ContactErrorCode.INVALID_JSON, headerLocale);
  }

  const locale = parsedBody.locale || headerLocale;
  const validation = validateContactPayload(parsedBody, locale);

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          id: validation.error.id,
          code: validation.error.code,
          message: validation.error.message,
          fieldErrors: validation.error.fieldErrors,
        },
      },
      { status: validation.error.status }
    );
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_CONTACT_EMAIL;
  const mailtoDetails = buildContactMailtoUrl({
    recipient,
    subject: validation.data.subject,
    name: validation.data.name,
    email: validation.data.email,
    message: validation.data.message,
    locale: validation.data.locale,
  });

  const t = getTranslations(validation.data.locale);

  return NextResponse.json(
    {
      ok: true,
      code: 'CONTACT_SUBMITTED',
      message: t.contact.feedback.success,
      data: {
        requestId: randomUUID(),
        recipient: mailtoDetails.recipient,
        formattedSubject: mailtoDetails.formattedSubject,
        mailtoUrl: mailtoDetails.mailtoUrl,
        submittedAt: new Date().toISOString(),
      },
    },
    { status: 200 }
  );
}
