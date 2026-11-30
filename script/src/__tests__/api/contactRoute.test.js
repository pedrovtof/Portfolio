import { beforeEach, describe, expect, it } from 'vitest';
import { POST } from '@/app/api/contact/route';
import { ContactErrorCode } from '@/lib/contactValidation';
import { resetRateLimitStore } from '@/lib/rateLimit';

/**
 * Helper to construct a Fetch Request targeting POST /api/contact.
 *
 * @param {string | object} body - Raw text or serializable JSON payload.
 * @param {Record<string, string>} [headers={}] - Additional HTTP headers.
 * @returns {Request} Configured POST request instance.
 */
function createContactRequest(body, headers = {}) {
  const payload = typeof body === 'string' ? body : JSON.stringify(body);
  return new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': '203.0.113.10',
      ...headers,
    },
    body: payload,
  });
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it('returns 200 OK with mailto metadata for a valid pt-BR payload', async () => {
    const response = await POST(
      createContactRequest({
        subject: 'Proposta de consultoria',
        name: 'Lucas Ferreira',
        email: 'lucas@exemplo.com.br',
        message: 'Precisamos de apoio com PostgreSQL na GCP.',
        locale: 'pt-BR',
      })
    );

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.code).toBe('CONTACT_SUBMITTED');
    expect(body.data.recipient).toBe('pedrovotf@gmail.com');
    expect(body.data.formattedSubject).toBe('Portfólio proposta - Proposta de consultoria');
    expect(body.data.mailtoUrl).toMatch(/^mailto:pedrovotf@gmail\.com\?subject=/);
    expect(body.data.requestId).toBeTruthy();
    expect(body.data.submittedAt).toBeTruthy();
  });

  it('returns 200 OK with localized English subject when locale is en', async () => {
    const response = await POST(
      createContactRequest({
        subject: 'Cloud DBA Opportunity',
        name: 'Emma Stone',
        message: 'We have an opening for a cloud database engineer.',
        locale: 'en',
      })
    );

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(body.data.formattedSubject).toBe('Portfolio inquiry - Cloud DBA Opportunity');
  });

  it('returns 400 INVALID_JSON when body is malformed JSON or non-object', async () => {
    const malformed = await POST(createContactRequest('{invalid-json'));
    const malformedBody = await malformed.json();

    expect(malformed.status).toBe(400);
    expect(malformedBody.ok).toBe(false);
    expect(malformedBody.error.id).toBe(ContactErrorCode.INVALID_JSON.id);
    expect(malformedBody.error.code).toBe('INVALID_JSON');

    const arrayResp = await POST(createContactRequest(['not', 'an', 'object']));
    const arrayBody = await arrayResp.json();
    expect(arrayResp.status).toBe(400);
    expect(arrayBody.error.code).toBe('INVALID_JSON');
  });

  it('returns 400 with specific business error codes for invalid fields', async () => {
    const missingResp = await POST(
      createContactRequest({ subject: '', name: 'Ana', message: '' }, { 'x-forwarded-for': '198.51.100.1' })
    );
    const missingBody = await missingResp.json();
    expect(missingResp.status).toBe(400);
    expect(missingBody.error.code).toBe('MISSING_REQUIRED_FIELDS');

    const shortSubjectResp = await POST(
      createContactRequest(
        { subject: 'Hey', name: 'Ana', message: 'Mensagem de teste' },
        { 'x-forwarded-for': '198.51.100.2' }
      )
    );
    const shortSubjectBody = await shortSubjectResp.json();
    expect(shortSubjectResp.status).toBe(400);
    expect(shortSubjectBody.error.code).toBe('INVALID_SUBJECT_LENGTH');

    const shortNameResp = await POST(
      createContactRequest(
        { subject: 'Assunto válido', name: 'A', message: 'Mensagem de teste' },
        { 'x-forwarded-for': '198.51.100.3' }
      )
    );
    const shortNameBody = await shortNameResp.json();
    expect(shortNameResp.status).toBe(400);
    expect(shortNameBody.error.code).toBe('INVALID_NAME_LENGTH');

    const shortMsgResp = await POST(
      createContactRequest(
        { subject: 'Assunto válido', name: 'Ana', message: 'Oi' },
        { 'x-forwarded-for': '198.51.100.4' }
      )
    );
    const shortMsgBody = await shortMsgResp.json();
    expect(shortMsgResp.status).toBe(400);
    expect(shortMsgBody.error.code).toBe('INVALID_MESSAGE_LENGTH');

    const badEmailResp = await POST(
      createContactRequest(
        { subject: 'Assunto válido', name: 'Ana', email: 'bad-email', message: 'Mensagem de teste' },
        { 'x-forwarded-for': '198.51.100.5' }
      )
    );
    const badEmailBody = await badEmailResp.json();
    expect(badEmailResp.status).toBe(400);
    expect(badEmailBody.error.code).toBe('INVALID_EMAIL_FORMAT');
  });

  it('returns 413 PAYLOAD_TOO_LARGE when request body exceeds 10 KB', async () => {
    const oversized = JSON.stringify({
      subject: 'Oversized payload test',
      name: 'Tester',
      message: 'A'.repeat(12000),
    });

    const response = await POST(createContactRequest(oversized));
    const body = await response.json();

    expect(response.status).toBe(413);
    expect(body.ok).toBe(false);
    expect(body.error.id).toBe(ContactErrorCode.PAYLOAD_TOO_LARGE.id);
    expect(body.error.code).toBe('PAYLOAD_TOO_LARGE');
  });

  it('returns 429 RATE_LIMIT_EXCEEDED with Retry-After after 5 requests from the same IP', async () => {
    const validPayload = {
      subject: 'Rate limit test',
      name: 'Pedro Tester',
      message: 'Testing rate limiter boundary.',
      locale: 'en',
    };

    for (let i = 0; i < 5; i += 1) {
      const okResp = await POST(createContactRequest(validPayload, { 'x-forwarded-for': '192.0.2.55' }));
      expect(okResp.status).toBe(200);
    }

    const blockedResp = await POST(createContactRequest(validPayload, { 'x-forwarded-for': '192.0.2.55' }));
    const blockedBody = await blockedResp.json();

    expect(blockedResp.status).toBe(429);
    expect(blockedResp.headers.get('retry-after')).toBeTruthy();
    expect(blockedBody.error.id).toBe(ContactErrorCode.RATE_LIMIT_EXCEEDED.id);
    expect(blockedBody.error.code).toBe('RATE_LIMIT_EXCEEDED');

    // A separate client IP remains unaffected
    const otherIpResp = await POST(createContactRequest(validPayload, { 'x-forwarded-for': '192.0.2.99' }));
    expect(otherIpResp.status).toBe(200);
  });
});
