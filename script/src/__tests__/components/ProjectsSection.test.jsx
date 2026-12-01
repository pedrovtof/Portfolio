import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ProjectsSection } from '@/components/sections/ProjectsSection';

describe('ProjectsSection', () => {
  it('renders all four featured projects with status badges, privacy pill, and real links', () => {
    render(
      <AppProviders>
        <ProjectsSection />
      </AppProviders>
    );

    expect(screen.getByRole('heading', { name: 'Easy Fin' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Selo Fácil' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nievo-AI' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nievo-Sofia' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Golden Equation' })).not.toBeInTheDocument();

    expect(screen.getAllByText('Ativo')).toHaveLength(2);
    expect(screen.getByText('Em Produção')).toBeInTheDocument();
    expect(screen.getByText('Em Construção')).toBeInTheDocument();

    // Non-interactive private code indicator for Selo Fácil
    expect(screen.getByText('Código Privado')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Site Oficial' })).toHaveAttribute(
      'href',
      'https://selofacil.com/'
    );

    const links = screen.getAllByRole('link');
    const hrefs = links.map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('https://github.com/pedrovtof/Nievo-easy-fin');
    expect(hrefs).toContain('https://selofacil.com/');
    expect(hrefs).toContain('https://github.com/pedrovtof/Nievo-AI');
    expect(hrefs).toContain('https://github.com/pedrovtof/Nievo-Sofia');
  });

  it('opens the accessible modal for a screenshot project and closes via Escape', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <ProjectsSection />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Detalhes: Easy Fin' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('img', { name: 'Easy Fin' })).toHaveAttribute(
      'src',
      '/images/projects/easy_fin.png'
    );
    expect(within(dialog).getByText(/microsserviços \.NET 10/i)).toBeInTheDocument();
    expect(within(dialog).getByText('C# / .NET 10')).toBeInTheDocument();
    expect(within(dialog).getByText('Redis')).toBeInTheDocument();
    expect(within(dialog).getByText('Kong API Gateway')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Código' })).toHaveAttribute(
      'href',
      'https://github.com/pedrovtof/Nievo-easy-fin'
    );

    // Screenshot error gracefully falls back to bespoke artwork
    fireEvent.error(within(dialog).getByRole('img', { name: 'Easy Fin' }));
    expect(within(dialog).queryByRole('img', { name: 'Easy Fin' })).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the modal for artwork-only private and open-source projects and closes via close button', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <ProjectsSection />
      </AppProviders>
    );

    // Artwork-only private production project (Selo Fácil)
    await user.click(screen.getByRole('button', { name: 'Detalhes: Selo Fácil' }));

    const seloDialog = screen.getByRole('dialog');
    expect(seloDialog).toBeInTheDocument();
    expect(within(seloDialog).queryByRole('img', { name: 'Selo Fácil' })).not.toBeInTheDocument();
    expect(
      within(seloDialog).getByText(/integração nativa em tempo real ao ERP Sankhya/i)
    ).toBeInTheDocument();
    expect(within(seloDialog).getByText('Código Privado')).toBeInTheDocument();
    expect(within(seloDialog).getByRole('link', { name: 'Site Oficial' })).toHaveAttribute(
      'href',
      'https://selofacil.com/'
    );
    expect(within(seloDialog).queryByRole('link', { name: 'Código' })).not.toBeInTheDocument();

    await user.click(within(seloDialog).getByRole('button', { name: 'Fechar detalhes do projeto' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Artwork-only open-source project (Nievo-AI)
    await user.click(screen.getByRole('button', { name: 'Detalhes: Nievo-AI' }));

    const aiDialog = screen.getByRole('dialog');
    expect(aiDialog).toBeInTheDocument();
    expect(within(aiDialog).getByText(/5 agentes especialistas/i)).toBeInTheDocument();
    expect(within(aiDialog).getByText('Multi-Agent Orchestration')).toBeInTheDocument();
    expect(within(aiDialog).getByRole('link', { name: 'Código' })).toHaveAttribute(
      'href',
      'https://github.com/pedrovtof/Nievo-AI'
    );

    await user.click(within(aiDialog).getByRole('button', { name: 'Fechar detalhes do projeto' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
