import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ContactSection } from '@/components/sections/ContactSection';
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
});
