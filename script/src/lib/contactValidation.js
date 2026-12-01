/**
 * Client-side validation rules, business error codes, text sanitization, Gmail
 * Web compose / mailto URL builders, clipboard helper, and window launchers
 * for the portfolio contact workflow.
 */

import { DEFAULT_CONTACT_EMAIL } from '@/data/portfolioData';

/**
 * Business error codes returned by client-side contact form validation.
 */
export const ContactErrorCode = Object.freeze({
  MISSING_REQUIRED_FIELDS: { id: 1002, code: 'MISSING_REQUIRED_FIELDS', status: 400 },
  INVALID_SUBJECT_LENGTH: { id: 1003, code: 'INVALID_SUBJECT_LENGTH', status: 400 },
  INVALID_NAME_LENGTH: { id: 1004, code: 'INVALID_NAME_LENGTH', status: 400 },
  INVALID_MESSAGE_LENGTH: { id: 1005, code: 'INVALID_MESSAGE_LENGTH', status: 400 },
  INVALID_EMAIL_FORMAT: { id: 1006, code: 'INVALID_EMAIL_FORMAT', status: 400 },
});

/**
 * Field length boundaries enforced during client-side contact validation.
 */
export const CONTACT_LIMITS = Object.freeze({
  subjectMin: 4,
  subjectMax: 150,
  nameMin: 2,
  nameMax: 100,
  messageMin: 4,
  messageMax: 2000,
  emailMax: 254,
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LOCALIZED_ERROR_MESSAGES = {
  'pt-BR': {
    MISSING_REQUIRED_FIELDS: 'Preencha todos os campos obrigatórios (Assunto, Nome e Mensagem).',
    INVALID_SUBJECT_LENGTH: `O assunto deve ter entre ${CONTACT_LIMITS.subjectMin} e ${CONTACT_LIMITS.subjectMax} caracteres.`,
    INVALID_NAME_LENGTH: `O nome deve ter entre ${CONTACT_LIMITS.nameMin} e ${CONTACT_LIMITS.nameMax} caracteres.`,
    INVALID_MESSAGE_LENGTH: `A mensagem deve ter entre ${CONTACT_LIMITS.messageMin} e ${CONTACT_LIMITS.messageMax} caracteres.`,
    INVALID_EMAIL_FORMAT: 'Informe um endereço de e-mail válido.',
  },
  en: {
    MISSING_REQUIRED_FIELDS: 'Please fill out all required fields (Subject, Name, and Message).',
    INVALID_SUBJECT_LENGTH: `Subject must be between ${CONTACT_LIMITS.subjectMin} and ${CONTACT_LIMITS.subjectMax} characters.`,
    INVALID_NAME_LENGTH: `Name must be between ${CONTACT_LIMITS.nameMin} and ${CONTACT_LIMITS.nameMax} characters.`,
    INVALID_MESSAGE_LENGTH: `Message must be between ${CONTACT_LIMITS.messageMin} and ${CONTACT_LIMITS.messageMax} characters.`,
    INVALID_EMAIL_FORMAT: 'Please provide a valid email address.',
  },
  es: {
    MISSING_REQUIRED_FIELDS: 'Completa todos los campos obligatorios (Asunto, Nombre y Mensaje).',
    INVALID_SUBJECT_LENGTH: `El asunto debe tener entre ${CONTACT_LIMITS.subjectMin} y ${CONTACT_LIMITS.subjectMax} caracteres.`,
    INVALID_NAME_LENGTH: `El nombre debe tener entre ${CONTACT_LIMITS.nameMin} y ${CONTACT_LIMITS.nameMax} caracteres.`,
    INVALID_MESSAGE_LENGTH: `El mensaje debe tener entre ${CONTACT_LIMITS.messageMin} y ${CONTACT_LIMITS.messageMax} caracteres.`,
    INVALID_EMAIL_FORMAT: 'Ingresa una dirección de correo electrónico válida.',
  },
};

const SUBJECT_PREFIX_BY_LOCALE = {
  'pt-BR': 'Portfólio proposta - ',
  en: 'Portfolio inquiry - ',
  es: 'Consulta sobre el portafolio - ',
};

const COPY_LABELS_BY_LOCALE = {
  'pt-BR': {
    to: 'Para',
    subject: 'Assunto',
  },
  en: {
    to: 'To',
    subject: 'Subject',
  },
  es: {
    to: 'Para',
    subject: 'Asunto',
  },
};

const GMAIL_COMPOSE_BASE_URL = 'https://mail.google.com/mail/?';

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
 * @param {string} [locale='pt-BR'] - Target UI locale.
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
 * Formats the localized email subject and structured message body shared
 * across Gmail Web compose links, mailto links, and clipboard copy text.
 *
 * @param {object} params - Sanitized contact values.
 * @param {string} [params.recipient] - Destination email address.
 * @param {string} params.subject - Contact subject line.
 * @param {string} params.name - Sender name.
 * @param {string} [params.email=''] - Optional sender reply-to email.
 * @param {string} params.message - Contact message body.
 * @param {string} [params.locale='pt-BR'] - Locale used for subject prefix.
 * @returns {{ recipient: string, formattedSubject: string, body: string }} Formatted message parts.
 */
function formatContactMessageParts({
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

  return {
    recipient,
    formattedSubject,
    body,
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
  const { recipient: resolvedRecipient, formattedSubject, body } = formatContactMessageParts({
    recipient,
    subject,
    name,
    email,
    message,
    locale,
  });
  const mailtoUrl = `mailto:${resolvedRecipient}?subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(body)}`;

  return {
    recipient: resolvedRecipient,
    formattedSubject,
    mailtoUrl,
  };
}

/**
 * Builds a single-encoded Gmail Web compose URL pre-filled with the portfolio
 * owner recipient, localized subject prefix, and sender message body.
 *
 * @param {object} params - Sanitized contact values.
 * @param {string} [params.recipient] - Destination email address.
 * @param {string} params.subject - Contact subject line.
 * @param {string} params.name - Sender name.
 * @param {string} [params.email] - Optional sender reply-to email.
 * @param {string} params.message - Contact message body.
 * @param {string} [params.locale='pt-BR'] - Locale used for subject prefix.
 * @returns {{ recipient: string, formattedSubject: string, body: string, gmailUrl: string }} Gmail compose metadata.
 */
export function buildContactGmailComposeUrl({
  recipient = DEFAULT_CONTACT_EMAIL,
  subject,
  name,
  email = '',
  message,
  locale = 'pt-BR',
}) {
  const { recipient: resolvedRecipient, formattedSubject, body } = formatContactMessageParts({
    recipient,
    subject,
    name,
    email,
    message,
    locale,
  });
  const gmailUrl =
    `${GMAIL_COMPOSE_BASE_URL}view=cm&fs=1` +
    `&to=${encodeURIComponent(resolvedRecipient)}` +
    `&su=${encodeURIComponent(formattedSubject)}` +
    `&body=${encodeURIComponent(body)}`;

  return {
    recipient: resolvedRecipient,
    formattedSubject,
    body,
    gmailUrl,
  };
}

/**
 * Builds a human-readable multi-line text representation of the contact
 * message so visitors can copy and paste it into any email client.
 *
 * @param {object} params - Sanitized contact values.
 * @param {string} [params.recipient] - Destination email address.
 * @param {string} params.subject - Contact subject line.
 * @param {string} params.name - Sender name.
 * @param {string} [params.email] - Optional sender reply-to email.
 * @param {string} params.message - Contact message body.
 * @param {string} [params.locale='pt-BR'] - Locale used for header labels and subject prefix.
 * @returns {string} Ready-to-paste contact message text.
 */
export function buildContactCopyText({
  recipient = DEFAULT_CONTACT_EMAIL,
  subject,
  name,
  email = '',
  message,
  locale = 'pt-BR',
}) {
  const { recipient: resolvedRecipient, formattedSubject, body } = formatContactMessageParts({
    recipient,
    subject,
    name,
    email,
    message,
    locale,
  });
  const labels = COPY_LABELS_BY_LOCALE[locale] || COPY_LABELS_BY_LOCALE['pt-BR'];

  return `${labels.to}: ${resolvedRecipient}\n${labels.subject}: ${formattedSubject}\n\n${body}`;
}

/**
 * Opens a validated Gmail Web compose URL in a new browser tab inside the
 * visitor's submit gesture while detecting real popup blocking and
 * neutralizing reverse tabnabbing without passing the "noopener" feature flag
 * (which forces window.open to return null per the HTML specification).
 *
 * @param {string} gmailUrl - Encoded Gmail Web compose URL starting with "https://mail.google.com/mail/?".
 * @param {{ open?: (url?: string, target?: string) => ({ opener?: unknown } | null) }} [targetWindow] - Target window object (defaults to the global browser window when available).
 * @returns {boolean} True when the new tab opened, false when blocked or invalid.
 */
export function openGmailComposeUrl(
  gmailUrl,
  targetWindow = typeof window !== 'undefined' ? window : undefined
) {
  if (
    typeof gmailUrl !== 'string' ||
    !gmailUrl.startsWith(GMAIL_COMPOSE_BASE_URL) ||
    gmailUrl.slice(GMAIL_COMPOSE_BASE_URL.length).trim().length === 0 ||
    /[\r\n]/.test(gmailUrl) ||
    !targetWindow ||
    typeof targetWindow.open !== 'function'
  ) {
    return false;
  }

  try {
    const openedWindow = targetWindow.open(gmailUrl, '_blank');
    if (!openedWindow) {
      return false;
    }

    try {
      openedWindow.opener = null;
    } catch {
      // Cross-origin window policies may restrict opener mutation after open.
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Copies non-empty plain text to the visitor's clipboard using the async
 * Clipboard API first and falling back to an off-screen textarea with
 * document.execCommand('copy') when unavailable or denied. Never throws.
 *
 * @param {string} text - Text content to copy to the clipboard.
 * @param {{ clipboard?: { writeText?: (value: string) => Promise<void> } }} [targetNavigator] - Navigator object (defaults to global navigator when available).
 * @param {Document} [targetDocument] - Document object used for the fallback textarea strategy.
 * @returns {Promise<boolean>} Resolves to true on successful copy, false otherwise.
 */
export async function copyTextToClipboard(
  text,
  targetNavigator = typeof navigator !== 'undefined' ? navigator : undefined,
  targetDocument = typeof document !== 'undefined' ? document : undefined
) {
  if (typeof text !== 'string' || text.trim().length === 0) {
    return false;
  }

  if (typeof targetNavigator?.clipboard?.writeText === 'function') {
    try {
      await targetNavigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy when Clipboard API permission is denied.
    }
  }

  if (
    !targetDocument ||
    typeof targetDocument.createElement !== 'function' ||
    !targetDocument.body ||
    typeof targetDocument.execCommand !== 'function'
  ) {
    return false;
  }

  const textarea = targetDocument.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute?.('readonly', '');
  if (textarea.style) {
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
  }

  targetDocument.body.appendChild(textarea);

  try {
    textarea.focus?.();
    textarea.select?.();
    return Boolean(targetDocument.execCommand('copy'));
  } catch {
    return false;
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
}

/**
 * Triggers the visitor's default email client for a validated mailto URL by
 * assigning window.location.href directly inside the user's submit gesture.
 *
 * @param {string} mailtoUrl - Encoded mailto URL starting with "mailto:".
 * @param {{ location?: { href?: string } }} [targetWindow] - Target window object (defaults to the global browser window when available).
 * @returns {boolean} True when the mailto navigation was assigned, false otherwise.
 */
export function openMailtoUrl(
  mailtoUrl,
  targetWindow = typeof window !== 'undefined' ? window : undefined
) {
  if (
    typeof mailtoUrl !== 'string' ||
    !mailtoUrl.startsWith('mailto:') ||
    mailtoUrl.slice('mailto:'.length).trim().length === 0 ||
    /[\r\n]/.test(mailtoUrl) ||
    !targetWindow ||
    !targetWindow.location
  ) {
    return false;
  }

  try {
    targetWindow.location.href = mailtoUrl;
    return true;
  } catch {
    return false;
  }
}
