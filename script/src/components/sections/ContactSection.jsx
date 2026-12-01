'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { DEFAULT_CONTACT_EMAIL, PORTFOLIO_PHOTOS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import {
  buildContactCopyText,
  buildContactGmailComposeUrl,
  buildContactMailtoUrl,
  copyTextToClipboard,
  openGmailComposeUrl,
  validateContactPayload,
} from '@/lib/contactValidation';

const INITIAL_FORM = {
  subject: '',
  name: '',
  email: '',
  message: '',
};

/**
 * Brief cooldown duration (in milliseconds) after opening Gmail Web in a new
 * tab to prevent accidental duplicate submissions.
 */
export const CONTACT_SUBMIT_COOLDOWN_MS = 2000;

/**
 * Duration (in milliseconds) that clipboard confirmation labels remain visible
 * before returning to their default idle state.
 */
export const COPY_FEEDBACK_DURATION_MS = 2500;

/**
 * Contact section ("06 // Vamos conversar") providing a client-side validated
 * contact form that opens a pre-filled Gmail Web compose screen in a new tab,
 * offers mailto and clipboard copy fallbacks, preserves user input when popups
 * are blocked, and showcases Pedro Fonseca's GCP event portrait.
 *
 * @param {object} [props] - Component properties.
 * @param {(gmailUrl: string) => boolean | void} [props.onOpenGmail=openGmailComposeUrl] - Callback invoked synchronously with the generated Gmail Web compose URL upon valid submission.
 * @param {(text: string) => Promise<boolean> | boolean} [props.onCopyText=copyTextToClipboard] - Callback invoked to copy formatted message text or the direct email address to the clipboard.
 * @returns {JSX.Element} Contact form and editorial photo section.
 */
export function ContactSection({
  onOpenGmail = openGmailComposeUrl,
  onCopyText = copyTextToClipboard,
} = {}) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusFeedback, setStatusFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageCopyStatus, setMessageCopyStatus] = useState('idle');
  const [emailCopyStatus, setEmailCopyStatus] = useState('idle');
  const isMountedRef = useRef(true);
  const cooldownTimerRef = useRef(null);
  const copyMessageTimerRef = useRef(null);
  const copyEmailTimerRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (cooldownTimerRef.current !== null) {
        clearTimeout(cooldownTimerRef.current);
        cooldownTimerRef.current = null;
      }
      if (copyMessageTimerRef.current !== null) {
        clearTimeout(copyMessageTimerRef.current);
        copyMessageTimerRef.current = null;
      }
      if (copyEmailTimerRef.current !== null) {
        clearTimeout(copyEmailTimerRef.current);
        copyEmailTimerRef.current = null;
      }
    };
  }, []);

  /**
   * Creates an input change handler that updates a form field and clears its
   * corresponding validation error as soon as the visitor edits the field.
   *
   * @param {string} field - Target form field key.
   * @returns {(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void} Change event listener.
   */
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

  /**
   * Copies the prepared contact message from the active status banner to the
   * clipboard and displays temporary confirmation or error feedback.
   *
   * @returns {Promise<void>} Resolves once clipboard feedback state is updated.
   */
  const handleCopyMessage = async () => {
    if (!statusFeedback?.copyText) {
      return;
    }

    let copied = false;
    try {
      const result = await onCopyText(statusFeedback.copyText);
      copied = result !== false;
    } catch {
      copied = false;
    }

    if (!isMountedRef.current) {
      return;
    }

    if (copyMessageTimerRef.current !== null) {
      clearTimeout(copyMessageTimerRef.current);
      copyMessageTimerRef.current = null;
    }

    if (!copied) {
      setMessageCopyStatus('error');
      return;
    }

    setMessageCopyStatus('copied');
    copyMessageTimerRef.current = setTimeout(() => {
      setMessageCopyStatus('idle');
      copyMessageTimerRef.current = null;
    }, COPY_FEEDBACK_DURATION_MS);
  };

  /**
   * Copies the portfolio owner's direct contact email address to the clipboard
   * and displays temporary confirmation or error feedback.
   *
   * @returns {Promise<void>} Resolves once clipboard feedback state is updated.
   */
  const handleCopyEmail = async () => {
    let copied = false;
    try {
      const result = await onCopyText(DEFAULT_CONTACT_EMAIL);
      copied = result !== false;
    } catch {
      copied = false;
    }

    if (!isMountedRef.current) {
      return;
    }

    if (copyEmailTimerRef.current !== null) {
      clearTimeout(copyEmailTimerRef.current);
      copyEmailTimerRef.current = null;
    }

    if (!copied) {
      setEmailCopyStatus('error');
      return;
    }

    setEmailCopyStatus('copied');
    copyEmailTimerRef.current = setTimeout(() => {
      setEmailCopyStatus('idle');
      copyEmailTimerRef.current = null;
    }, COPY_FEEDBACK_DURATION_MS);
  };

  /**
   * Validates the contact payload, constructs localized Gmail Web, mailto, and
   * clipboard representations, opens Gmail Web synchronously inside the submit
   * gesture, and updates accessible status or error feedback accordingly.
   *
   * @param {React.FormEvent<HTMLFormElement>} event - Form submission event.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setStatusFeedback(null);
    setMessageCopyStatus('idle');
    if (copyMessageTimerRef.current !== null) {
      clearTimeout(copyMessageTimerRef.current);
      copyMessageTimerRef.current = null;
    }

    const validation = validateContactPayload(form, locale);
    if (!validation.valid) {
      setFieldErrors(validation.error.fieldErrors);
      setStatusFeedback({
        type: 'error',
        message: validation.error.message,
      });
      return;
    }

    const gmailDetails = buildContactGmailComposeUrl({
      recipient: DEFAULT_CONTACT_EMAIL,
      ...validation.data,
    });
    const mailtoDetails = buildContactMailtoUrl({
      recipient: DEFAULT_CONTACT_EMAIL,
      ...validation.data,
    });
    const copyText = buildContactCopyText({
      recipient: DEFAULT_CONTACT_EMAIL,
      ...validation.data,
    });

    let launched = false;
    try {
      const result = onOpenGmail(gmailDetails.gmailUrl);
      launched = result !== false;
    } catch {
      launched = false;
    }

    setFieldErrors({});

    if (!launched) {
      setIsSubmitting(false);
      setStatusFeedback({
        type: 'error',
        message: t.contact.feedback.error,
        gmailUrl: gmailDetails.gmailUrl,
        mailtoUrl: mailtoDetails.mailtoUrl,
        copyText,
        recipient: gmailDetails.recipient,
      });
      return;
    }

    setForm(INITIAL_FORM);
    setIsSubmitting(true);
    setStatusFeedback({
      type: 'success',
      message: t.contact.feedback.success,
      gmailUrl: gmailDetails.gmailUrl,
      mailtoUrl: mailtoDetails.mailtoUrl,
      copyText,
      recipient: gmailDetails.recipient,
    });

    if (cooldownTimerRef.current !== null) {
      clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      cooldownTimerRef.current = null;
    }, CONTACT_SUBMIT_COOLDOWN_MS);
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

                {statusFeedback.gmailUrl ? (
                  <div className="flex flex-col gap-2 pl-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={statusFeedback.gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 font-mono text-label-sm ${
                          statusFeedback.type === 'error'
                            ? 'text-error underline underline-offset-2 hover:opacity-80'
                            : 'text-primary hover:underline'
                        }`}
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {t.contact.openGmail}
                      </a>

                      {statusFeedback.mailtoUrl ? (
                        <a
                          href={statusFeedback.mailtoUrl}
                          className={`inline-flex items-center gap-1.5 font-mono text-label-sm ${
                            statusFeedback.type === 'error'
                              ? 'text-error underline underline-offset-2 hover:opacity-80'
                              : 'text-primary hover:underline'
                          }`}
                        >
                          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {t.contact.openEmailClient}
                        </a>
                      ) : null}

                      {statusFeedback.copyText ? (
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
                            statusFeedback.type === 'error'
                              ? 'border-error/40 bg-error-container/20 text-error hover:bg-error-container/35'
                              : 'border-hairline bg-surface-container/80 text-on-surface hover:border-primary-container/50 hover:text-primary'
                          }`}
                        >
                          {messageCopyStatus === 'copied' ? (
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          {messageCopyStatus === 'copied'
                            ? t.contact.copiedMessage
                            : t.contact.copyMessage}
                        </button>
                      ) : null}
                    </div>

                    {messageCopyStatus === 'error' ? (
                      <p aria-live="polite" className="font-mono text-label-sm text-error">
                        {t.contact.copyError}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="btn-primary px-8 py-3.5"
              >
                {isSubmitting ? t.contact.submittingButton : t.contact.submitButton}
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2 font-sans text-body-sm text-on-surface-variant">
                <span>
                  {t.contact.directEmailHint}{' '}
                  <a
                    href={`mailto:${DEFAULT_CONTACT_EMAIL}`}
                    className="font-mono text-label-md text-primary hover:underline"
                  >
                    {DEFAULT_CONTACT_EMAIL}
                  </a>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-hairline bg-surface-container/80 font-mono text-label-sm text-on-surface-variant hover:border-primary-container/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container"
                >
                  {emailCopyStatus === 'copied' ? (
                    <Check className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {emailCopyStatus === 'copied' ? t.contact.copiedEmail : t.contact.copyEmail}
                </button>
                {emailCopyStatus === 'error' ? (
                  <span aria-live="polite" className="font-mono text-label-sm text-error">
                    {t.contact.copyError}
                  </span>
                ) : null}
              </div>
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
