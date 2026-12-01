import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ContactSection, MAILTO_COOLDOWN_MS } from '@/components/sections/ContactSection';
import { buildContactMailtoUrl } from '@/lib/contactValidation';

describe('ContactSection', () => {
  it('shows accessible validation errors when submitting empty required fields without opening mailto', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Abrir cliente de e-mail' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-describedby', 'assunto-error');
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-describedby', 'nome-error');
    expect(screen.getByLabelText('Mensagem')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Mensagem')).toHaveAttribute('aria-describedby', 'mensagem-error');
    expect(onOpenMailto).not.toHaveBeenCalled();

    // Typing into a field clears its individual accessible error state
    await user.type(screen.getByLabelText('Assunto'), 'Consultoria Cloud');
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-invalid', 'false');
    expect(screen.getByLabelText('Assunto')).not.toHaveAttribute('aria-describedby');
  });

  it('rejects invalid optional email format before triggering mailto', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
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
    expect(onOpenMailto).not.toHaveBeenCalled();
  });

  it('invokes onOpenMailto synchronously with encoded mailto URL, shows status feedback with fallback link, and resets form', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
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

    const expectedMailto = buildContactMailtoUrl({
      recipient: 'pedrovotf@gmail.com',
      subject: 'Projeto Next.js',
      name: 'Fernanda Lima',
      email: 'fernanda@studio.dev',
      message: 'Vamos conversar sobre uma nova arquitetura web.',
      locale: 'pt-BR',
    }).mailtoUrl;

    expect(onOpenMailto).toHaveBeenCalledTimes(1);
    expect(onOpenMailto).toHaveBeenCalledWith(expectedMailto);

    const statusBanner = screen.getByRole('status');
    expect(statusBanner).toHaveTextContent(
      'Abrindo seu cliente de e-mail com a mensagem preenchida! Caso não abra automaticamente, clique no link abaixo ou escreva para pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      expectedMailto
    );

    expect(subjectInput).toHaveValue('');
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });

  it('renders an always-visible direct mailto link for pedrovotf@gmail.com', () => {
    render(
      <AppProviders>
        <ContactSection onOpenMailto={vi.fn()} />
      </AppProviders>
    );

    const directLink = screen.getByRole('link', { name: 'pedrovotf@gmail.com' });
    expect(directLink).toBeInTheDocument();
    expect(directLink).toHaveAttribute('href', 'mailto:pedrovotf@gmail.com');
  });

  it('omits Email line from mailto body when optional email is left blank and still invokes onOpenMailto', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn();

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Nova demanda');
    await user.type(screen.getByLabelText('Nome'), 'Rafael');
    await user.type(screen.getByLabelText('Mensagem'), 'Mensagem enviada sem e-mail opcional.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(onOpenMailto).toHaveBeenCalledTimes(1);
    const [mailtoUrl] = onOpenMailto.mock.calls[0];
    expect(mailtoUrl).toMatch(/^mailto:pedrovotf@gmail\.com\?subject=.*&body=.*/);

    const decodedUrl = decodeURIComponent(mailtoUrl);
    expect(decodedUrl).toContain('From: Rafael');
    expect(decodedUrl).toContain('Mensagem enviada sem e-mail opcional.');
    expect(decodedUrl).not.toContain('Email:');
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      mailtoUrl
    );
  });

  it('preserves user inputs and shows accessible error feedback with fallback link when onOpenMailto throws', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn(() => {
      throw new Error('Blocked mailto protocol');
    });

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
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

    const expectedMailto = buildContactMailtoUrl({
      recipient: 'pedrovotf@gmail.com',
      subject: 'Migração Cloud SQL',
      name: 'Mariana Alves',
      email: 'mariana@empresa.com',
      message: 'Precisamos planejar uma migração sem downtime.',
      locale: 'pt-BR',
    }).mailtoUrl;

    expect(onOpenMailto).toHaveBeenCalledTimes(1);
    expect(onOpenMailto).toHaveBeenCalledWith(expectedMailto);

    const alertBanner = screen.getByRole('alert');
    expect(alertBanner).toHaveTextContent(
      'Não foi possível abrir seu cliente de e-mail automaticamente. Tente novamente usando o link abaixo ou escreva para pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      expectedMailto
    );

    // Keeps user input intact and submit button enabled for retry
    expect(subjectInput).toHaveValue('Migração Cloud SQL');
    expect(nameInput).toHaveValue('Mariana Alves');
    expect(emailInput).toHaveValue('mariana@empresa.com');
    expect(messageInput).toHaveValue('Precisamos planejar uma migração sem downtime.');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });

  it('preserves user inputs and shows accessible error feedback with fallback link when onOpenMailto returns false', async () => {
    const user = userEvent.setup();
    const onOpenMailto = vi.fn(() => false);

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailto} />
      </AppProviders>
    );

    const subjectInput = screen.getByLabelText('Assunto');
    const nameInput = screen.getByLabelText('Nome');
    const messageInput = screen.getByLabelText('Mensagem');

    await user.type(subjectInput, 'Consultoria DevOps');
    await user.type(nameInput, 'Lucas Prado');
    await user.type(messageInput, 'Queremos revisar nossa infraestrutura Kubernetes.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    const expectedMailto = buildContactMailtoUrl({
      recipient: 'pedrovotf@gmail.com',
      subject: 'Consultoria DevOps',
      name: 'Lucas Prado',
      message: 'Queremos revisar nossa infraestrutura Kubernetes.',
      locale: 'pt-BR',
    }).mailtoUrl;

    expect(onOpenMailto).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Não foi possível abrir seu cliente de e-mail automaticamente.'
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      expectedMailto
    );
    expect(subjectInput).toHaveValue('Consultoria DevOps');
    expect(nameInput).toHaveValue('Lucas Prado');
    expect(messageInput).toHaveValue('Queremos revisar nossa infraestrutura Kubernetes.');
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });

  it('renders localized error and success feedback in English and Spanish', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem('portfolio-locale', 'en');
    const onOpenMailtoEn = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);

    const { unmount } = render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailtoEn} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Subject'), 'Backend Consulting');
    await user.type(screen.getByLabelText('Name'), 'Claire Adams');
    await user.type(screen.getByLabelText('Message'), 'We need help scaling our .NET APIs.');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Could not open your email client automatically. Please try again using the link below or write to pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('link', { name: 'Open email client' })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Portfolio inquiry - Backend Consulting'))
    );

    // Retry immediately since inputs were preserved and submit button remained enabled
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Opening your email client with your pre-filled message! If it does not open automatically, click the link below or write to pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('button', { name: 'Opening...' })).toBeDisabled();

    unmount();

    window.localStorage.setItem('portfolio-locale', 'es');
    const onOpenMailtoEs = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);

    render(
      <AppProviders>
        <ContactSection onOpenMailto={onOpenMailtoEs} />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Asunto'), 'Consultoría Cloud');
    await user.type(screen.getByLabelText('Nombre'), 'Diego Torres');
    await user.type(
      screen.getByLabelText('Mensaje'),
      'Buscamos apoyo en arquitectura PostgreSQL multicloud.'
    );
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'No se pudo abrir tu cliente de correo automáticamente. Inténtalo de nuevo usando el enlace de abajo o escribe a pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de correo' })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Consulta sobre el portafolio - Consultoría Cloud'))
    );

    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      '¡Abriendo tu cliente de correo con el mensaje completado! Si no se abre automáticamente, haz clic en el enlace de abajo o escribe a pedrovotf@gmail.com.'
    );
    expect(screen.getByRole('button', { name: 'Abriendo...' })).toBeDisabled();
  });

  it('applies a brief submitting cooldown after opening mailto, prevents duplicate submissions, and cleans up on unmount', () => {
    vi.useFakeTimers();

    try {
      const onOpenMailto = vi.fn(() => true);
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

      const { unmount } = render(
        <AppProviders>
          <ContactSection onOpenMailto={onOpenMailto} />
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

      expect(onOpenMailto).toHaveBeenCalledTimes(1);

      const submitButton = screen.getByRole('button', { name: 'Abrindo...' });
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveAttribute('aria-busy', 'true');

      // Submitting again during cooldown is ignored
      fireEvent.submit(form);
      expect(onOpenMailto).toHaveBeenCalledTimes(1);

      act(() => {
        vi.advanceTimersByTime(MAILTO_COOLDOWN_MS);
      });

      const reenabledButton = screen.getByRole('button', { name: 'Enviar' });
      expect(reenabledButton).toBeEnabled();
      expect(reenabledButton).toHaveAttribute('aria-busy', 'false');

      // Trigger another submission and unmount mid-cooldown to verify timer cleanup
      fireEvent.change(screen.getByLabelText('Assunto'), {
        target: { value: 'Segunda mensagem' },
      });
      fireEvent.change(screen.getByLabelText('Nome'), {
        target: { value: 'Bruno Souza' },
      });
      fireEvent.change(screen.getByLabelText('Mensagem'), {
        target: { value: 'Confirmando limpeza do temporizador ao desmontar.' },
      });
      fireEvent.submit(form);

      expect(onOpenMailto).toHaveBeenCalledTimes(2);

      unmount();
      expect(clearTimeoutSpy).toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
