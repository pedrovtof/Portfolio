'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { DEFAULT_CONTACT_EMAIL, PORTFOLIO_PHOTOS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import {
  buildContactMailtoUrl,
  openMailtoUrl,
  validateContactPayload,
} from '@/lib/contactValidation';

const INITIAL_FORM = {
  subject: '',
  name: '',
  email: '',
  message: '',
};

/**
 * Contact section ("06 // Vamos conversar") providing a client-side validated
 * contact form that opens the visitor's default email client via a localized
 * mailto URL, renders accessible field errors and live status feedback with a
 * direct mailto fallback link, and showcases Pedro Fonseca's GCP event portrait.
 *
 * @param {object} [props] - Component properties.
 * @param {(mailtoUrl: string) => void} [props.onOpenMailto=openMailtoUrl] - Callback invoked synchronously with the generated mailto URL upon valid submission.
 * @returns {JSX.Element} Contact form and editorial photo section.
 */
export function ContactSection({ onOpenMailto = openMailtoUrl } = {}) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusFeedback, setStatusFeedback] = useState(null);

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatusFeedback(null);

    const validation = validateContactPayload(form, locale);
    if (!validation.valid) {
      setFieldErrors(validation.error.fieldErrors);
      setStatusFeedback({
        type: 'error',
        message: validation.error.message,
      });
      return;
    }

    const mailtoDetails = buildContactMailtoUrl({
      recipient: DEFAULT_CONTACT_EMAIL,
      ...validation.data,
    });

    onOpenMailto(mailtoDetails.mailtoUrl);

    setFieldErrors({});
    setForm(INITIAL_FORM);
    setStatusFeedback({
      type: 'success',
      message: t.contact.feedback.success,
      mailtoUrl: mailtoDetails.mailtoUrl,
      recipient: mailtoDetails.recipient,
    });
  };

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="w-full bg-canvas border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-md text-primary uppercase">
              {t.contact.indexLabel}
            </span>
            <h2
              id="contact-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface"
            >
              {t.contact.title}
            </h2>
            <p className="font-sans text-body-md text-on-surface-variant">
              {t.contact.subtitle}
            </p>
          </div>

          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="assunto"
                  className="font-mono text-label-sm text-on-surface-variant uppercase"
                >
                  {t.contact.fields.subjectLabel}
                </label>
                <input
                  id="assunto"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleFieldChange('subject')}
                  placeholder={t.contact.fields.subjectPlaceholder}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'assunto-error' : undefined}
                  className="form-input"
                />
                {fieldErrors.subject ? (
                  <p id="assunto-error" className="font-mono text-label-sm text-error">
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="nome"
                  className="font-mono text-label-sm text-on-surface-variant uppercase"
                >
                  {t.contact.fields.nameLabel}
                </label>
                <input
                  id="nome"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleFieldChange('name')}
                  placeholder={t.contact.fields.namePlaceholder}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'nome-error' : undefined}
                  className="form-input"
                />
                {fieldErrors.name ? (
                  <p id="nome-error" className="font-mono text-label-sm text-error">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                {t.contact.fields.emailLabel}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleFieldChange('email')}
                placeholder={t.contact.fields.emailPlaceholder}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className="form-input"
              />
              {fieldErrors.email ? (
                <p id="email-error" className="font-mono text-label-sm text-error">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="mensagem"
                className="font-mono text-label-sm text-on-surface-variant uppercase"
              >
                {t.contact.fields.messageLabel}
              </label>
              <textarea
                id="mensagem"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleFieldChange('message')}
                placeholder={t.contact.fields.messagePlaceholder}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'mensagem-error' : undefined}
                className="form-input resize-none"
              />
              {fieldErrors.message ? (
                <p id="mensagem-error" className="font-mono text-label-sm text-error">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            {statusFeedback ? (
              <div
                id="form-feedback"
                role={statusFeedback.type === 'error' ? 'alert' : 'status'}
                className={`rounded-lg border px-4 py-3.5 flex flex-col gap-2 ${
                  statusFeedback.type === 'success'
                    ? 'bg-primary-container/10 border-primary-container/40 text-on-surface'
                    : 'bg-error-container/25 border-error/40 text-error'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {statusFeedback.type === 'success' ? (
                    <CheckCircle2
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p className="font-sans text-body-sm">{statusFeedback.message}</p>
                </div>

                {statusFeedback.type === 'success' && statusFeedback.mailtoUrl ? (
                  <div className="pl-7">
                    <a
                      href={statusFeedback.mailtoUrl}
                      className="inline-flex items-center gap-1.5 font-mono text-label-sm text-primary hover:underline"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      {t.contact.openEmailClient}
                    </a>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="btn-primary px-8 py-3.5"
              >
                {t.contact.submitButton}
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              <p className="font-sans text-body-sm text-on-surface-variant">
                {t.contact.directEmailHint}{' '}
                <a
                  href={`mailto:${DEFAULT_CONTACT_EMAIL}`}
                  className="font-mono text-label-md text-primary hover:underline"
                >
                  {DEFAULT_CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Right GCP event editorial photo */}
        <div className="lg:col-span-5">
          <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container-high border border-hairline shadow-surface-card">
            <Image
              src={PORTFOLIO_PHOTOS.contact}
              alt={t.contact.photoAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 440px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
