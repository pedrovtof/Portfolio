/**
 * Shared validation rules, business error codes, text sanitization, and mailto
 * builder for the portfolio contact workflow (client form and POST /api/contact).
 */

import { DEFAULT_CONTACT_EMAIL } from '@/data/portfolioData';

/**
 * Business error codes returned by contact validation and the /api/contact route.
 */
export const ContactErrorCode = Object.freeze({
  INVALID_JSON: { id: 1001, code: 'INVALID_JSON', status: 400 },
  MISSING_REQUIRED_FIELDS: { id: 1002, code: 'MISSING_REQUIRED_FIELDS', status: 400 },
  INVALID_SUBJECT_LENGTH: { id: 1003, code: 'INVALID_SUBJECT_LENGTH', status: 400 },
  INVALID_NAME_LENGTH: { id: 1004, code: 'INVALID_NAME_LENGTH', status: 400 },
  INVALID_MESSAGE_LENGTH: { id: 1005, code: 'INVALID_MESSAGE_LENGTH', status: 400 },
  INVALID_EMAIL_FORMAT: { id: 1006, code: 'INVALID_EMAIL_FORMAT', status: 400 },
  PAYLOAD_TOO_LARGE: { id: 1007, code: 'PAYLOAD_TOO_LARGE', status: 413 },
  RATE_LIMIT_EXCEEDED: { id: 1008, code: 'RATE_LIMIT_EXCEEDED', status: 429 },
});

/**
 * Length and payload boundaries enforced across client and server validation.
 */
export const CONTACT_LIMITS = Object.freeze({
  subjectMin: 4,
  subjectMax: 150,
  nameMin: 2,
  nameMax: 100,
  messageMin: 4,
  messageMax: 2000,
  emailMax: 254,
  maxBodyBytes: 10 * 1024,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LOCALIZED_ERROR_MESSAGES = {
  'pt-BR': {
    INVALID_JSON: 'O corpo da requisição precisa ser um JSON válido.',
    MISSING_REQUIRED_FIELDS: 'Preencha todos os campos obrigatórios (Assunto, Nome e Mensagem).',
    INVALID_SUBJECT_LENGTH: `O assunto deve ter entre ${CONTACT_LIMITS.subjectMin} e ${CONTACT_LIMITS.subjectMax} caracteres.`,
    INVALID_NAME_LENGTH: `O nome deve ter entre ${CONTACT_LIMITS.nameMin} e ${CONTACT_LIMITS.nameMax} caracteres.`,
    INVALID_MESSAGE_LENGTH: `A mensagem deve ter entre ${CONTACT_LIMITS.messageMin} e ${CONTACT_LIMITS.messageMax} caracteres.`,
    INVALID_EMAIL_FORMAT: 'Informe um endereço de e-mail válido.',
    PAYLOAD_TOO_LARGE: 'O tamanho da requisição excede o limite permitido de 10 KB.',
    RATE_LIMIT_EXCEEDED: 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.',
  },
  en: {
    INVALID_JSON: 'Request body must be valid JSON.',
    MISSING_REQUIRED_FIELDS: 'Please fill out all required fields (Subject, Name, and Message).',
    INVALID_SUBJECT_LENGTH: `Subject must be between ${CONTACT_LIMITS.subjectMin} and ${CONTACT_LIMITS.subjectMax} characters.`,
    INVALID_NAME_LENGTH: `Name must be between ${CONTACT_LIMITS.nameMin} and ${CONTACT_LIMITS.nameMax} characters.`,
    INVALID_MESSAGE_LENGTH: `Message must be between ${CONTACT_LIMITS.messageMin} and ${CONTACT_LIMITS.messageMax} characters.`,
    INVALID_EMAIL_FORMAT: 'Please provide a valid email address.',
    PAYLOAD_TOO_LARGE: 'Request payload exceeds the maximum allowed limit of 10 KB.',
    RATE_LIMIT_EXCEEDED: 'Too many requests in a short period. Please wait a moment and try again.',
  },
  es: {
    INVALID_JSON: 'El cuerpo de la solicitud debe ser un JSON válido.',
    MISSING_REQUIRED_FIELDS: 'Completa todos los campos obligatorios (Asunto, Nombre y Mensaje).',
    INVALID_SUBJECT_LENGTH: `El asunto debe tener entre ${CONTACT_LIMITS.subjectMin} y ${CONTACT_LIMITS.subjectMax} caracteres.`,
    INVALID_NAME_LENGTH: `El nombre debe tener entre ${CONTACT_LIMITS.nameMin} y ${CONTACT_LIMITS.nameMax} caracteres.`,
    INVALID_MESSAGE_LENGTH: `El mensaje debe tener entre ${CONTACT_LIMITS.messageMin} y ${CONTACT_LIMITS.messageMax} caracteres.`,
    INVALID_EMAIL_FORMAT: 'Ingresa una dirección de correo electrónico válida.',
    PAYLOAD_TOO_LARGE: 'El tamaño de la solicitud supera el límite permitido de 10 KB.',
    RATE_LIMIT_EXCEEDED: 'Demasiados intentos seguidos. Espera unos instantes e inténtalo de nuevo.',
  },
};

const SUBJECT_PREFIX_BY_LOCALE = {
  'pt-BR': 'Portfólio proposta - ',
  en: 'Portfolio inquiry - ',
  es: 'Consulta sobre el portafolio - ',
};

/**
 * Strips non-printable control characters (preserving tabs and newlines) and trims text.
 *
 * @param {unknown} value - Raw user input value.
 * @returns {string} Cleaned string value.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

/**
 * Resolves a human-readable localized error message for a ContactErrorCode.
 *
 * @param {string} errorCode - One of the keys in ContactErrorCode.
 * @param {string} [locale='pt-BR'] - Target UI or API locale.
 * @returns {string} Localized error message.
 */
export function getContactErrorMessage(errorCode, locale = 'pt-BR') {
  const dictionary = LOCALIZED_ERROR_MESSAGES[locale] || LOCALIZED_ERROR_MESSAGES['pt-BR'];
  return dictionary[errorCode] || dictionary.MISSING_REQUIRED_FIELDS;
}

/**
 * Validates and sanitizes a contact form submission payload.
 * Returns either a normalized payload or a structured error descriptor with field-level details.
 *
 * @param {object} payload - Raw contact form payload.
 * @param {string} [locale='pt-BR'] - Locale used to format validation error messages.
 * @returns {{
 *   valid: boolean,
 *   data?: { subject: string, name: string, email: string, message: string, locale: string },
 *   error?: { id: number, code: string, status: number, message: string, fieldErrors: Record<string, string> }
 * }} Validation outcome.
 */
export function validateContactPayload(payload, locale = 'pt-BR') {
  const resolvedLocale = LOCALIZED_ERROR_MESSAGES[locale] ? locale : 'pt-BR';
  const subject = sanitizeText(payload?.subject);
  const name = sanitizeText(payload?.name);
  const message = sanitizeText(payload?.message);
  const email = sanitizeText(payload?.email);

  const fieldErrors = {};
  let primaryError = null;

  const setError = (field, descriptor) => {
    const localizedMessage = getContactErrorMessage(descriptor.code, resolvedLocale);
    if (!fieldErrors[field]) {
      fieldErrors[field] = localizedMessage;
    }
    if (!primaryError) {
      primaryError = { ...descriptor, message: localizedMessage };
    }
  };

  if (!subject || !name || !message) {
    if (!subject) setError('subject', ContactErrorCode.MISSING_REQUIRED_FIELDS);
    if (!name) setError('name', ContactErrorCode.MISSING_REQUIRED_FIELDS);
    if (!message) setError('message', ContactErrorCode.MISSING_REQUIRED_FIELDS);
  }

  if (subject && (subject.length < CONTACT_LIMITS.subjectMin || subject.length > CONTACT_LIMITS.subjectMax)) {
    setError('subject', ContactErrorCode.INVALID_SUBJECT_LENGTH);
  }

  if (name && (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax)) {
    setError('name', ContactErrorCode.INVALID_NAME_LENGTH);
  }

  if (message && (message.length < CONTACT_LIMITS.messageMin || message.length > CONTACT_LIMITS.messageMax)) {
    setError('message', ContactErrorCode.INVALID_MESSAGE_LENGTH);
  }

  if (email && (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email))) {
    setError('email', ContactErrorCode.INVALID_EMAIL_FORMAT);
  }

  if (primaryError) {
    return {
      valid: false,
      error: {
        ...primaryError,
        fieldErrors,
      },
    };
  }

  return {
    valid: true,
    data: {
      subject,
      name,
      email,
      message,
      locale: resolvedLocale,
    },
  };
}

/**
 * Builds a properly encoded mailto URL targeting the portfolio owner.
 *
 * @param {object} params - Sanitized contact values.
 * @param {string} [params.recipient] - Destination email address.
 * @param {string} params.subject - Contact subject line.
 * @param {string} params.name - Sender name.
 * @param {string} [params.email] - Optional sender reply-to email.
 * @param {string} params.message - Contact message body.
 * @param {string} [params.locale='pt-BR'] - Locale used for subject prefix.
 * @returns {{ recipient: string, formattedSubject: string, mailtoUrl: string }} Mailto metadata.
 */
export function buildContactMailtoUrl({
  recipient = DEFAULT_CONTACT_EMAIL,
  subject,
  name,
  email = '',
  message,
  locale = 'pt-BR',
}) {
  const prefix = SUBJECT_PREFIX_BY_LOCALE[locale] || SUBJECT_PREFIX_BY_LOCALE['pt-BR'];
  const formattedSubject = `${prefix}${subject}`;
  const headerLines = [`From: ${name}`];

  if (email) {
    headerLines.push(`Email: ${email}`);
  }

  const body = `${headerLines.join('\n')}\n\n${message}`;
  const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(body)}`;

  return {
    recipient,
    formattedSubject,
    mailtoUrl,
  };
}
