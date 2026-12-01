import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import {
  CONTACT_SUBMIT_COOLDOWN_MS,
  ContactSection,
  COPY_FEEDBACK_DURATION_MS,
} from '@/components/sections/ContactSection';
import {
  buildContactCopyText,
  buildContactGmailComposeUrl,
  buildContactMailtoUrl,
} from '@/lib/contactValidation';

describe('ContactSection', () => {
  it('shows accessible validation errors when submitting empty required fields without opening Gmail', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={vi.fn()} />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Abrir no Gmail' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Abrir cliente de e-mail' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Copiar mensagem' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-describedby', 'assunto-error');
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-describedby', 'nome-error');
    expect(screen.getByLabelText('Mensagem')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Mensagem')).toHaveAttribute('aria-describedby', 'mensagem-error');
    expect(onOpenGmail).not.toHaveBeenCalled();

    // Typing into a field clears its individual accessible error state
    await user.type(screen.getByLabelText('Assunto'), 'Consultoria Cloud');
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-invalid', 'false');
    expect(screen.getByLabelText('Assunto')).not.toHaveAttribute('aria-describedby');
  });

  it('rejects invalid optional email format before opening Gmail', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={vi.fn()} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Consultoria DBA');
    await user.type(screen.getByLabelText('Nome'), 'João Costa');
    await user.type(screen.getByLabelText('E-mail (opcional)'), 'email-invalido');
    await user.type(screen.getByLabelText('Mensagem'), 'Preciso de apoio com Oracle Cloud.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/e-mail válido/i);
    expect(screen.getByLabelText('E-mail (opcional)')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('E-mail (opcional)')).toHaveAttribute(
      'aria-describedby',
      'email-error'
    );
    expect(onOpenGmail).not.toHaveBeenCalled();
  });

  it('invokes onOpenGmail synchronously with encoded Gmail URL, shows Gmail/mailto/copy fallbacks, and resets form', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn(() => true);
    const onCopyText = vi.fn().mockResolvedValue(true);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={onCopyText} />
      </AppProviders>
    );

    const subjectInput = screen.getByLabelText('Assunto');
    const nameInput = screen.getByLabelText('Nome');
    const emailInput = screen.getByLabelText('E-mail (opcional)');
    const messageInput = screen.getByLabelText('Mensagem');

    await user.type(subjectInput, 'Projeto Next.js');
    await user.type(nameInput, 'Fernanda Lima');
    await user.type(emailInput, 'fernanda@studio.dev');
    await user.type(messageInput, 'Vamos conversar sobre uma nova arquitetura web.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    const payload = {
      recipient: 'pedrovotf@gmail.com',
      subject: 'Projeto Next.js',
      name: 'Fernanda Lima',
      email: 'fernanda@studio.dev',
      message: 'Vamos conversar sobre uma nova arquitetura web.',
      locale: 'pt-BR',
    };
    const expectedGmail = buildContactGmailComposeUrl(payload).gmailUrl;
    const expectedMailto = buildContactMailtoUrl(payload).mailtoUrl;
    const expectedCopyText = buildContactCopyText(payload);

    expect(onOpenGmail).toHaveBeenCalledTimes(1);
    expect(onOpenGmail).toHaveBeenCalledWith(expectedGmail);

    const statusBanner = screen.getByRole('status');
    expect(statusBanner).toHaveTextContent(
      'Abrimos o Gmail Web em uma nova aba com sua mensagem preenchida!'
    );

    const gmailLink = screen.getByRole('link', { name: 'Abrir no Gmail' });
    expect(gmailLink).toHaveAttribute('href', expectedGmail);
    expect(gmailLink).toHaveAttribute('target', '_blank');
    expect(gmailLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      expectedMailto
    );

    // Copy message button copies formatted text and shows temporary confirmation
    await user.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
    expect(onCopyText).toHaveBeenCalledTimes(1);
    expect(onCopyText).toHaveBeenCalledWith(expectedCopyText);
    expect(screen.getByRole('button', { name: 'Mensagem copiada!' })).toBeInTheDocument();

    expect(subjectInput).toHaveValue('');
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });

  it('renders an always-visible direct mailto link and 1-click Copy email button with error fallback', async () => {
    const user = userEvent.setup();
    const onCopyText = vi.fn().mockResolvedValueOnce(true).mockResolvedValueOnce(false);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={vi.fn()} onCopyText={onCopyText} />
      </AppProviders>
    );

    const directLink = screen.getByRole('link', { name: 'pedrovotf@gmail.com' });
    expect(directLink).toBeInTheDocument();
    expect(directLink).toHaveAttribute('href', 'mailto:pedrovotf@gmail.com');

    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(onCopyText).toHaveBeenCalledWith('pedrovotf@gmail.com');
    expect(screen.getByRole('button', { name: 'E-mail copiado!' })).toBeInTheDocument();

    // Clicking again when copy fails displays accessible copyError text
    await user.click(screen.getByRole('button', { name: 'E-mail copiado!' }));
    expect(screen.getByText('Não foi possível copiar automaticamente.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copiar e-mail' })).toBeInTheDocument();
  });

  it('shows accessible copy error when copying the prepared message fails or throws', async () => {
    const user = userEvent.setup();
    const onCopyText = vi
      .fn()
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(new Error('Clipboard unavailable'));

    render(
      <AppProviders>
        <ContactSection onOpenGmail={vi.fn(() => true)} onCopyText={onCopyText} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Nova demanda');
    await user.type(screen.getByLabelText('Nome'), 'Rafael');
    await user.type(screen.getByLabelText('Mensagem'), 'Mensagem enviada sem e-mail opcional.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    await user.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
    expect(screen.getByText('Não foi possível copiar automaticamente.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copiar mensagem' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
    expect(screen.getByText('Não foi possível copiar automaticamente.')).toBeInTheDocument();
  });

  it('omits Email line from Gmail URL, mailto fallback, and copied text when optional email is blank', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn(() => true);
    const onCopyText = vi.fn().mockResolvedValue(true);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={onCopyText} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Nova demanda');
    await user.type(screen.getByLabelText('Nome'), 'Rafael');
    await user.type(screen.getByLabelText('Mensagem'), 'Mensagem enviada sem e-mail opcional.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(onOpenGmail).toHaveBeenCalledTimes(1);
    const [gmailUrl] = onOpenGmail.mock.calls[0];
    const parsedGmail = new URL(gmailUrl);
    expect(parsedGmail.searchParams.get('body')).toBe(
      'From: Rafael\n\nMensagem enviada sem e-mail opcional.'
    );
    expect(parsedGmail.searchParams.get('body')).not.toContain('Email:');

    const mailtoHref = screen.getByRole('link', { name: 'Abrir cliente de e-mail' }).getAttribute('href');
    expect(decodeURIComponent(mailtoHref)).not.toContain('Email:');

    await user.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
    expect(onCopyText).toHaveBeenCalledWith(
      'Para: pedrovotf@gmail.com\nAssunto: Portfólio proposta - Nova demanda\n\nFrom: Rafael\n\nMensagem enviada sem e-mail opcional.'
    );
  });

  it('preserves user inputs and shows error banner with Gmail, mailto, and copy actions when onOpenGmail throws', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn(() => {
      throw new Error('Blocked popup');
    });
    const onCopyText = vi.fn().mockResolvedValue(true);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={onCopyText} />
      </AppProviders>
    );

    const subjectInput = screen.getByLabelText('Assunto');
    const nameInput = screen.getByLabelText('Nome');
    const emailInput = screen.getByLabelText('E-mail (opcional)');
    const messageInput = screen.getByLabelText('Mensagem');

    await user.type(subjectInput, 'Migração Cloud SQL');
    await user.type(nameInput, 'Mariana Alves');
    await user.type(emailInput, 'mariana@empresa.com');
    await user.type(messageInput, 'Precisamos planejar uma migração sem downtime.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    const payload = {
      recipient: 'pedrovotf@gmail.com',
      subject: 'Migração Cloud SQL',
      name: 'Mariana Alves',
      email: 'mariana@empresa.com',
      message: 'Precisamos planejar uma migração sem downtime.',
      locale: 'pt-BR',
    };
    const expectedGmail = buildContactGmailComposeUrl(payload).gmailUrl;
    const expectedMailto = buildContactMailtoUrl(payload).mailtoUrl;
    const expectedCopyText = buildContactCopyText(payload);

    expect(onOpenGmail).toHaveBeenCalledTimes(1);
    expect(onOpenGmail).toHaveBeenCalledWith(expectedGmail);

    const alertBanner = screen.getByRole('alert');
    expect(alertBanner).toHaveTextContent(
      'O navegador bloqueou a abertura automática do Gmail em uma nova aba.'
    );

    const gmailLink = screen.getByRole('link', { name: 'Abrir no Gmail' });
    expect(gmailLink).toHaveAttribute('href', expectedGmail);
    expect(gmailLink).toHaveAttribute('target', '_blank');
    expect(gmailLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      expectedMailto
    );

    await user.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
    expect(onCopyText).toHaveBeenCalledWith(expectedCopyText);
    expect(screen.getByRole('button', { name: 'Mensagem copiada!' })).toBeInTheDocument();

    // Keeps user input intact and submit button enabled for retry
    expect(subjectInput).toHaveValue('Migração Cloud SQL');
    expect(nameInput).toHaveValue('Mariana Alves');
    expect(emailInput).toHaveValue('mariana@empresa.com');
    expect(messageInput).toHaveValue('Precisamos planejar uma migração sem downtime.');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });

  it('preserves user inputs and shows error banner with all 3 fallback actions when popup blocker returns false', async () => {
    const user = userEvent.setup();
    const onOpenGmail = vi.fn(() => false);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmail} onCopyText={vi.fn().mockResolvedValue(true)} />
      </AppProviders>
    );

    const subjectInput = screen.getByLabelText('Assunto');
    const nameInput = screen.getByLabelText('Nome');
    const messageInput = screen.getByLabelText('Mensagem');

    await user.type(subjectInput, 'Consultoria DevOps');
    await user.type(nameInput, 'Lucas Prado');
    await user.type(messageInput, 'Queremos revisar nossa infraestrutura Kubernetes.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    const payload = {
      recipient: 'pedrovotf@gmail.com',
      subject: 'Consultoria DevOps',
      name: 'Lucas Prado',
      message: 'Queremos revisar nossa infraestrutura Kubernetes.',
      locale: 'pt-BR',
    };

    expect(onOpenGmail).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'O navegador bloqueou a abertura automática do Gmail em uma nova aba.'
    );
    expect(screen.getByRole('link', { name: 'Abrir no Gmail' })).toHaveAttribute(
      'href',
      buildContactGmailComposeUrl(payload).gmailUrl
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      buildContactMailtoUrl(payload).mailtoUrl
    );
    expect(screen.getByRole('button', { name: 'Copiar mensagem' })).toBeInTheDocument();
    expect(subjectInput).toHaveValue('Consultoria DevOps');
    expect(nameInput).toHaveValue('Lucas Prado');
    expect(messageInput).toHaveValue('Queremos revisar nossa infraestrutura Kubernetes.');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });

  it('renders localized Gmail, mailto, and copy actions in English and Spanish', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem('portfolio-locale', 'en');
    const onOpenGmailEn = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    const onCopyTextEn = vi.fn().mockResolvedValue(true);

    const { unmount } = render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmailEn} onCopyText={onCopyTextEn} />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Copy email' }));
    expect(screen.getByRole('button', { name: 'Email copied!' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('Subject'), 'Backend Consulting');
    await user.type(screen.getByLabelText('Name'), 'Claire Adams');
    await user.type(screen.getByLabelText('Message'), 'We need help scaling our .NET APIs.');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Your browser may have blocked opening Gmail automatically in a new tab.'
    );
    expect(screen.getByRole('link', { name: 'Open in Gmail' })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Portfolio inquiry - Backend Consulting'))
    );
    expect(screen.getByRole('link', { name: 'Open email client' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copy message' })).toBeInTheDocument();

    // Retry immediately since inputs were preserved and submit button remained enabled
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Gmail Web opened in a new tab with your pre-filled message!'
    );
    expect(screen.getByRole('button', { name: 'Opening...' })).toBeDisabled();

    unmount();

    window.localStorage.setItem('portfolio-locale', 'es');
    const onOpenGmailEs = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    const onCopyTextEs = vi.fn().mockResolvedValue(true);

    render(
      <AppProviders>
        <ContactSection onOpenGmail={onOpenGmailEs} onCopyText={onCopyTextEs} />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));
    expect(screen.getByRole('button', { name: '¡Correo copiado!' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('Asunto'), 'Consultoría Cloud');
    await user.type(screen.getByLabelText('Nombre'), 'Diego Torres');
    await user.type(
      screen.getByLabelText('Mensaje'),
      'Buscamos apoyo en arquitectura PostgreSQL multicloud.'
    );
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Tu navegador pudo haber bloqueado la apertura automática de Gmail en una nueva pestaña.'
    );
    expect(screen.getByRole('link', { name: 'Abrir en Gmail' })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Consulta sobre el portafolio - Consultoría Cloud'))
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de correo' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copiar mensaje' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      '¡Abrimos Gmail Web en una nueva pestaña con tu mensaje completado!'
    );
    expect(screen.getByRole('button', { name: 'Abriendo...' })).toBeDisabled();
  });

  it('applies submit cooldown and copy feedback timers, prevents duplicate submissions, and cleans up all timers on unmount', async () => {
    vi.useFakeTimers();

    try {
      const onOpenGmail = vi.fn(() => true);
      const onCopyText = vi.fn(() => Promise.resolve(true));
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

      const { unmount } = render(
        <AppProviders>
          <ContactSection onOpenGmail={onOpenGmail} onCopyText={onCopyText} />
        </AppProviders>
      );

      fireEvent.change(screen.getByLabelText('Assunto'), {
        target: { value: 'Projeto Arquitetura' },
      });
      fireEvent.change(screen.getByLabelText('Nome'), {
        target: { value: 'Bruno Souza' },
      });
      fireEvent.change(screen.getByLabelText('Mensagem'), {
        target: { value: 'Gostaria de agendar uma conversa técnica.' },
      });

      const form = document.getElementById('contact-form');
      fireEvent.submit(form);

      expect(onOpenGmail).toHaveBeenCalledTimes(1);

      const submitButton = screen.getByRole('button', { name: 'Abrindo...' });
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveAttribute('aria-busy', 'true');

      // Submitting again during cooldown is ignored
      fireEvent.submit(form);
      expect(onOpenGmail).toHaveBeenCalledTimes(1);

      // Copy message & copy email buttons revert after COPY_FEEDBACK_DURATION_MS
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
        fireEvent.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
        await Promise.resolve();
      });

      expect(screen.getByRole('button', { name: 'Mensagem copiada!' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'E-mail copiado!' })).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(CONTACT_SUBMIT_COOLDOWN_MS);
      });

      const reenabledButton = screen.getByRole('button', { name: 'Enviar' });
      expect(reenabledButton).toBeEnabled();
      expect(reenabledButton).toHaveAttribute('aria-busy', 'false');

      act(() => {
        vi.advanceTimersByTime(COPY_FEEDBACK_DURATION_MS - CONTACT_SUBMIT_COOLDOWN_MS);
      });

      expect(screen.getByRole('button', { name: 'Copiar mensagem' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Copiar e-mail' })).toBeInTheDocument();

      // Activate all three timers and unmount before they elapse to verify cleanup
      fireEvent.change(screen.getByLabelText('Assunto'), {
        target: { value: 'Segunda mensagem' },
      });
      fireEvent.change(screen.getByLabelText('Nome'), {
        target: { value: 'Bruno Souza' },
      });
      fireEvent.change(screen.getByLabelText('Mensagem'), {
        target: { value: 'Confirmando limpeza dos temporizadores ao desmontar.' },
      });
      fireEvent.submit(form);

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copiar mensagem' }));
        fireEvent.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
        await Promise.resolve();
      });

      clearTimeoutSpy.mockClear();
      unmount();

      expect(clearTimeoutSpy).toHaveBeenCalledTimes(3);
    } finally {
      vi.useRealTimers();
    }
  });
});
