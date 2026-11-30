import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ContactSection } from '@/components/sections/ContactSection';

describe('ContactSection', () => {
  it('shows accessible validation errors when submitting empty required fields', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <ContactSection />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByLabelText('Assunto')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Mensagem')).toHaveAttribute('aria-invalid', 'true');
  });

  it('rejects invalid optional email format before sending network request', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(global, 'fetch');

    render(
      <AppProviders>
        <ContactSection />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Consultoria DBA');
    await user.type(screen.getByLabelText('Nome'), 'João Costa');
    await user.type(screen.getByLabelText('E-mail (opcional)'), 'email-invalido');
    await user.type(screen.getByLabelText('Mensagem'), 'Preciso de apoio com Oracle Cloud.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(screen.getByRole('alert')).toHaveTextContent(/e-mail válido/i);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits valid data to POST /api/contact, shows success feedback with mailto link, and resets form', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        code: 'CONTACT_SUBMITTED',
        message: 'Mensagem validada e registrada com sucesso!',
        data: {
          recipient: 'pedrovotf@gmail.com',
          mailtoUrl: 'mailto:pedrovotf@gmail.com?subject=Teste',
        },
      }),
    });

    render(
      <AppProviders>
        <ContactSection />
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

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Mensagem validada e registrada com sucesso!');
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
    expect(screen.getByRole('link', { name: 'Abrir cliente de e-mail' })).toHaveAttribute(
      'href',
      'mailto:pedrovotf@gmail.com?subject=Teste'
    );
    expect(subjectInput).toHaveValue('');
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });

  it('shows accessible error alert when API returns an error or network fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      json: async () => ({
        ok: false,
        error: {
          id: 1008,
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Muitas tentativas em sequência.',
        },
      }),
    });

    render(
      <AppProviders>
        <ContactSection />
      </AppProviders>
    );

    await user.type(screen.getByLabelText('Assunto'), 'Nova demanda');
    await user.type(screen.getByLabelText('Nome'), 'Rafael');
    await user.type(screen.getByLabelText('Mensagem'), 'Mensagem de teste para erro 429.');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Muitas tentativas em sequência.');
    });
  });
});
