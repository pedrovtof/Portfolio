import { describe, expect, it } from 'vitest';
import {
  buildContactMailtoUrl,
  CONTACT_LIMITS,
  ContactErrorCode,
  sanitizeText,
  validateContactPayload,
} from '@/lib/contactValidation';

describe('contactValidation', () => {
  it('sanitizes control characters and trims surrounding whitespace', () => {
    expect(sanitizeText('  Hello\u0000\u0007\r\nWorld  ')).toBe('Hello\nWorld');
    expect(sanitizeText(null)).toBe('');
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
});
