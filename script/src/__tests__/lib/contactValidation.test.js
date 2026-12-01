import { describe, expect, it, vi } from 'vitest';
import {
  buildContactCopyText,
  buildContactGmailComposeUrl,
  buildContactMailtoUrl,
  CONTACT_LIMITS,
  ContactErrorCode,
  copyTextToClipboard,
  getContactErrorMessage,
  openGmailComposeUrl,
  openMailtoUrl,
  sanitizeText,
  validateContactPayload,
} from '@/lib/contactValidation';

describe('contactValidation', () => {
  it('exposes only client-side validation error codes and limits without server API entries', () => {
    expect(Object.keys(ContactErrorCode).sort()).toEqual([
      'INVALID_EMAIL_FORMAT',
      'INVALID_MESSAGE_LENGTH',
      'INVALID_NAME_LENGTH',
      'INVALID_SUBJECT_LENGTH',
      'MISSING_REQUIRED_FIELDS',
    ]);
    expect(ContactErrorCode).not.toHaveProperty('INVALID_JSON');
    expect(ContactErrorCode).not.toHaveProperty('PAYLOAD_TOO_LARGE');
    expect(ContactErrorCode).not.toHaveProperty('RATE_LIMIT_EXCEEDED');
    expect(CONTACT_LIMITS).not.toHaveProperty('maxBodyBytes');
  });

  it('sanitizes control characters and trims surrounding whitespace', () => {
    expect(sanitizeText('  Hello\u0000\u0007\r\nWorld  ')).toBe('Hello\nWorld');
    expect(sanitizeText(null)).toBe('');
  });

  it('resolves localized error messages and falls back to pt-BR for unknown locales or codes', () => {
    expect(getContactErrorMessage('INVALID_EMAIL_FORMAT', 'es')).toContain('correo electrónico');
    expect(getContactErrorMessage('UNKNOWN_CODE', 'fr-FR')).toBe(
      getContactErrorMessage('MISSING_REQUIRED_FIELDS', 'pt-BR')
    );
  });

  it('validates a complete valid contact payload in pt-BR and en', () => {
    const result = validateContactPayload(
      {
        subject: 'Consultoria Cloud GCP',
        name: 'Maria Silva',
        email: 'maria@empresa.com',
        message: 'Gostaria de conversar sobre migração PostgreSQL.',
      },
      'pt-BR'
    );

    expect(result.valid).toBe(true);
    expect(result.data).toEqual({
      subject: 'Consultoria Cloud GCP',
      name: 'Maria Silva',
      email: 'maria@empresa.com',
      message: 'Gostaria de conversar sobre migração PostgreSQL.',
      locale: 'pt-BR',
    });
  });

  it('rejects missing required fields with MISSING_REQUIRED_FIELDS', () => {
    const result = validateContactPayload({ subject: '', name: '', message: '' }, 'pt-BR');

    expect(result.valid).toBe(false);
    expect(result.error.id).toBe(ContactErrorCode.MISSING_REQUIRED_FIELDS.id);
    expect(result.error.code).toBe('MISSING_REQUIRED_FIELDS');
    expect(result.error.fieldErrors.subject).toBeTruthy();
    expect(result.error.fieldErrors.name).toBeTruthy();
    expect(result.error.fieldErrors.message).toBeTruthy();
  });

  it('rejects subject, name, and message outside allowed length boundaries', () => {
    const shortSubject = validateContactPayload(
      { subject: 'Oi', name: 'Pedro', message: 'Mensagem válida' },
      'en'
    );
    expect(shortSubject.valid).toBe(false);
    expect(shortSubject.error.code).toBe('INVALID_SUBJECT_LENGTH');

    const shortName = validateContactPayload(
      { subject: 'Valid Subject', name: 'A', message: 'Valid message body' },
      'en'
    );
    expect(shortName.valid).toBe(false);
    expect(shortName.error.code).toBe('INVALID_NAME_LENGTH');

    const longMessage = validateContactPayload(
      {
        subject: 'Valid Subject',
        name: 'Alice',
        message: 'x'.repeat(CONTACT_LIMITS.messageMax + 1),
      },
      'es'
    );
    expect(longMessage.valid).toBe(false);
    expect(longMessage.error.code).toBe('INVALID_MESSAGE_LENGTH');
  });

  it('rejects invalid optional email format while permitting empty email', () => {
    const withoutEmail = validateContactPayload(
      { subject: 'Projeto Web', name: 'Carlos', message: 'Vamos agendar uma reunião.' },
      'pt-BR'
    );
    expect(withoutEmail.valid).toBe(true);

    const invalidEmail = validateContactPayload(
      {
        subject: 'Projeto Web',
        name: 'Carlos',
        email: 'not-an-email',
        message: 'Vamos agendar uma reunião.',
      },
      'en'
    );
    expect(invalidEmail.valid).toBe(false);
    expect(invalidEmail.error.code).toBe('INVALID_EMAIL_FORMAT');
    expect(invalidEmail.error.fieldErrors.email).toContain('valid email');
  });

  it('builds a properly single-encoded mailto URL with localized subject prefix', () => {
    const result = buildContactMailtoUrl({
      subject: 'Database Architecture',
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Let us discuss PostgreSQL tuning.',
      locale: 'en',
    });

    expect(result.recipient).toBe('pedrovotf@gmail.com');
    expect(result.formattedSubject).toBe('Portfolio inquiry - Database Architecture');
    expect(result.mailtoUrl).toContain('mailto:pedrovotf@gmail.com?subject=');
    expect(decodeURIComponent(result.mailtoUrl)).toContain('Email: jane@example.com');
    expect(decodeURIComponent(result.mailtoUrl)).toContain('Let us discuss PostgreSQL tuning.');
  });

  it('omits Email line from mailto body when email is empty', () => {
    const result = buildContactMailtoUrl({
      subject: 'Consultoria Cloud',
      name: 'Ana Paula',
      message: 'Podemos conversar sobre arquitetura multicloud?',
      locale: 'pt-BR',
    });

    const decodedUrl = decodeURIComponent(result.mailtoUrl);
    expect(decodedUrl).toContain('Portfólio proposta - Consultoria Cloud');
    expect(decodedUrl).toContain('From: Ana Paula');
    expect(decodedUrl).not.toContain('Email:');
  });

  it('keeps message body single-encoded without double-encoding spaces or special characters', () => {
    const result = buildContactMailtoUrl({
      subject: 'Arquitetura & Dados?',
      name: 'Pedro Fonseca',
      message: 'Olá mundo!\n100% pronto para começar & testar?',
      locale: 'es',
    });

    expect(result.mailtoUrl).not.toContain('%2520');
    expect(result.mailtoUrl).not.toContain('%250A');

    const parsed = new URL(result.mailtoUrl);
    expect(parsed.protocol).toBe('mailto:');
    expect(parsed.pathname).toBe('pedrovotf@gmail.com');
    expect(parsed.searchParams.get('subject')).toBe(
      'Consulta sobre el portafolio - Arquitetura & Dados?'
    );
    expect(parsed.searchParams.get('body')).toBe(
      'From: Pedro Fonseca\n\nOlá mundo!\n100% pronto para começar & testar?'
    );
  });

  it('opens a valid mailto URL by assigning targetWindow.location.href directly without creating DOM anchors', () => {
    const mailtoUrl = 'mailto:pedrovotf@gmail.com?subject=Teste&body=Ol%C3%A1';
    const initialAnchorCount = document.body.querySelectorAll('a').length;
    const mockWindow = {
      location: {
        href: 'https://portfolio.local/',
      },
    };

    const opened = openMailtoUrl(mailtoUrl, mockWindow);

    expect(opened).toBe(true);
    expect(mockWindow.location.href).toBe(mailtoUrl);
    expect(document.body.querySelectorAll('a')).toHaveLength(initialAnchorCount);
  });

  it('returns false when assigning targetWindow.location.href throws an error', () => {
    const mailtoUrl = 'mailto:pedrovotf@gmail.com?subject=Erro';
    const mockWindow = {
      location: {},
    };

    Object.defineProperty(mockWindow.location, 'href', {
      set() {
        throw new Error('Blocked mailto navigation');
      },
    });

    expect(openMailtoUrl(mailtoUrl, mockWindow)).toBe(false);
  });

  it('returns false when targetWindow or targetWindow.location is unavailable', () => {
    const mailtoUrl = 'mailto:pedrovotf@gmail.com?subject=Teste';

    expect(openMailtoUrl(mailtoUrl, null)).toBe(false);
    expect(openMailtoUrl(mailtoUrl, {})).toBe(false);
  });

  it('safely ignores invalid, empty-target, CRLF-injected, and non-mailto URL inputs', () => {
    const hrefSetter = vi.fn();
    const mockWindow = {
      location: {},
    };
    Object.defineProperty(mockWindow.location, 'href', {
      set: hrefSetter,
    });

    for (const invalidUrl of [
      '',
      'mailto:',
      'mailto:   ',
      'mailto:pedrovotf@gmail.com\r\nBcc:evil@example.com',
      'https://example.com',
      'javascript:alert(1)',
      null,
      undefined,
      123,
    ]) {
      expect(openMailtoUrl(invalidUrl, mockWindow)).toBe(false);
    }

    expect(hrefSetter).not.toHaveBeenCalled();
  });

  it('builds a single-encoded Gmail Web compose URL with localized subject prefix and optional email', () => {
    const result = buildContactGmailComposeUrl({
      subject: 'Arquitetura & Dados?',
      name: 'Pedro Fonseca',
      email: 'contato@empresa.com',
      message: 'Olá mundo!\n100% pronto para começar & testar?',
      locale: 'pt-BR',
    });

    expect(result.recipient).toBe('pedrovotf@gmail.com');
    expect(result.formattedSubject).toBe('Portfólio proposta - Arquitetura & Dados?');
    expect(result.body).toBe(
      'From: Pedro Fonseca\nEmail: contato@empresa.com\n\nOlá mundo!\n100% pronto para começar & testar?'
    );
    expect(result.gmailUrl).toMatch(/^https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1&to=/);
    expect(result.gmailUrl).not.toContain('%2520');
    expect(result.gmailUrl).not.toContain('%250A');

    const parsed = new URL(result.gmailUrl);
    expect(parsed.origin).toBe('https://mail.google.com');
    expect(parsed.pathname).toBe('/mail/');
    expect(parsed.searchParams.get('view')).toBe('cm');
    expect(parsed.searchParams.get('fs')).toBe('1');
    expect(parsed.searchParams.get('to')).toBe('pedrovotf@gmail.com');
    expect(parsed.searchParams.get('su')).toBe('Portfólio proposta - Arquitetura & Dados?');
    expect(parsed.searchParams.get('body')).toBe(result.body);
  });

  it('omits Email line from Gmail compose URL and copy text when optional email is blank', () => {
    const gmail = buildContactGmailComposeUrl({
      subject: 'Database Architecture',
      name: 'Jane Doe',
      message: 'Let us talk about cloud databases.',
      locale: 'en',
    });

    expect(gmail.formattedSubject).toBe('Portfolio inquiry - Database Architecture');
    expect(gmail.body).toBe('From: Jane Doe\n\nLet us talk about cloud databases.');
    expect(gmail.body).not.toContain('Email:');

    const copyTextEn = buildContactCopyText({
      subject: 'Database Architecture',
      name: 'Jane Doe',
      message: 'Let us talk about cloud databases.',
      locale: 'en',
    });
    expect(copyTextEn).toBe(
      'To: pedrovotf@gmail.com\nSubject: Portfolio inquiry - Database Architecture\n\nFrom: Jane Doe\n\nLet us talk about cloud databases.'
    );

    const copyTextPt = buildContactCopyText({
      subject: 'Consultoria Cloud',
      name: 'Maria Silva',
      email: 'maria@empresa.com',
      message: 'Vamos conversar sobre GCP.',
      locale: 'pt-BR',
    });
    expect(copyTextPt).toBe(
      'Para: pedrovotf@gmail.com\nAssunto: Portfólio proposta - Consultoria Cloud\n\nFrom: Maria Silva\nEmail: maria@empresa.com\n\nVamos conversar sobre GCP.'
    );

    const copyTextEs = buildContactCopyText({
      subject: 'Consultoría Cloud',
      name: 'Diego Torres',
      message: 'Queremos revisar PostgreSQL.',
      locale: 'es',
    });
    expect(copyTextEs).toBe(
      'Para: pedrovotf@gmail.com\nAsunto: Consulta sobre el portafolio - Consultoría Cloud\n\nFrom: Diego Torres\n\nQueremos revisar PostgreSQL.'
    );
  });

  it('opens Gmail compose URL in a new tab without passing noopener feature and clears opener', () => {
    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1&to=pedrovotf%40gmail.com&su=Teste&body=Ol%C3%A1';
    const openedTab = { opener: { location: 'https://portfolio.local' } };
    const openSpy = vi.fn(() => openedTab);
    const mockWindow = { open: openSpy };

    const opened = openGmailComposeUrl(gmailUrl, mockWindow);

    expect(opened).toBe(true);
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy).toHaveBeenCalledWith(gmailUrl, '_blank');
    expect(openedTab.opener).toBeNull();
  });

  it('still returns true when opened Gmail tab restricts opener mutation', () => {
    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=pedrovotf%40gmail.com';
    const openedTab = {};
    Object.defineProperty(openedTab, 'opener', {
      set() {
        throw new Error('Cross-origin opener read-only');
      },
    });
    const mockWindow = { open: vi.fn(() => openedTab) };

    expect(openGmailComposeUrl(gmailUrl, mockWindow)).toBe(true);
  });

  it('returns false when browser popup blocker returns null or window.open throws', () => {
    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=pedrovotf%40gmail.com';

    expect(openGmailComposeUrl(gmailUrl, { open: vi.fn(() => null) })).toBe(false);
    expect(
      openGmailComposeUrl(gmailUrl, {
        open: vi.fn(() => {
          throw new Error('Popup blocked');
        }),
      })
    ).toBe(false);
    expect(openGmailComposeUrl(gmailUrl, null)).toBe(false);
    expect(openGmailComposeUrl(gmailUrl, {})).toBe(false);
  });

  it('rejects invalid, empty-query, CRLF-injected, and non-Gmail URLs without calling window.open', () => {
    const openSpy = vi.fn(() => ({ opener: {} }));
    const mockWindow = { open: openSpy };

    for (const invalidUrl of [
      '',
      'https://mail.google.com/mail/?',
      'https://mail.google.com/mail/?   ',
      'https://mail.google.com/mail/?view=cm\r\n&to=evil@example.com',
      'https://evil.example.com/mail/?view=cm',
      'mailto:pedrovotf@gmail.com',
      'javascript:alert(1)',
      null,
      undefined,
      123,
    ]) {
      expect(openGmailComposeUrl(invalidUrl, mockWindow)).toBe(false);
    }

    expect(openSpy).not.toHaveBeenCalled();
  });

  it('copies text using navigator.clipboard.writeText when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const mockNavigator = { clipboard: { writeText } };

    const copied = await copyTextToClipboard('pedrovotf@gmail.com', mockNavigator, null);

    expect(copied).toBe(true);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith('pedrovotf@gmail.com');
  });

  it('falls back to off-screen textarea and document.execCommand when Clipboard API is unavailable or rejects', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard permission denied'));
    const execCommand = vi.fn(() => true);
    const originalExecCommand = document.execCommand;
    document.execCommand = execCommand;

    const initialTextareaCount = document.body.querySelectorAll('textarea').length;

    try {
      const copiedAfterRejection = await copyTextToClipboard(
        'Mensagem de teste',
        { clipboard: { writeText } },
        document
      );
      expect(copiedAfterRejection).toBe(true);
      expect(writeText).toHaveBeenCalledTimes(1);
      expect(execCommand).toHaveBeenCalledWith('copy');
      expect(document.body.querySelectorAll('textarea')).toHaveLength(initialTextareaCount);

      const copiedWithoutApi = await copyTextToClipboard('pedrovotf@gmail.com', {}, document);
      expect(copiedWithoutApi).toBe(true);
      expect(execCommand).toHaveBeenCalledTimes(2);
      expect(document.body.querySelectorAll('textarea')).toHaveLength(initialTextareaCount);
    } finally {
      document.execCommand = originalExecCommand;
    }
  });

  it('returns false without throwing when both clipboard strategies fail or input is empty', async () => {
    const execCommand = vi.fn(() => false);
    const originalExecCommand = document.execCommand;
    document.execCommand = execCommand;

    const initialTextareaCount = document.body.querySelectorAll('textarea').length;

    try {
      expect(await copyTextToClipboard('', {}, document)).toBe(false);
      expect(await copyTextToClipboard('   ', {}, document)).toBe(false);
      expect(await copyTextToClipboard(null, {}, document)).toBe(false);
      expect(await copyTextToClipboard('Texto válido', {}, document)).toBe(false);
      expect(document.body.querySelectorAll('textarea')).toHaveLength(initialTextareaCount);

      document.execCommand = vi.fn(() => {
        throw new Error('execCommand blocked');
      });
      expect(await copyTextToClipboard('Texto válido', {}, document)).toBe(false);
      expect(document.body.querySelectorAll('textarea')).toHaveLength(initialTextareaCount);

      expect(await copyTextToClipboard('Texto válido', {}, null)).toBe(false);
    } finally {
      document.execCommand = originalExecCommand;
    }
  });
});
