import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ProjectsSection } from '@/components/sections/ProjectsSection';

describe('ProjectsSection', () => {
  it('renders all three projects with status badges and real repository/demo links', () => {
    render(
      <AppProviders>
        <ProjectsSection />
      </AppProviders>
    );

    expect(screen.getByRole('heading', { name: 'Controle de orçamento' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Golden Equation' })).toBeInTheDocument();

    expect(screen.getByText('Em Construção')).toBeInTheDocument();
    expect(screen.getAllByText('Finalizado')).toHaveLength(2);

    const links = screen.getAllByRole('link');
    const hrefs = links.map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('https://github.com/pedrovtof/Nievo-easy-fin');
    expect(hrefs).toContain('https://github.com/pedrovtof/Portfolio');
    expect(hrefs).toContain('https://portfolio-two-blush-90.vercel.app/');
    expect(hrefs).toContain('https://github.com/pedrovtof/golden-aqua-solver');
    expect(hrefs).toContain('https://golden-aqua-solver.lovable.app/');
  });

  it('opens the accessible project detail modal and closes via Escape or close button', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <ProjectsSection />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Detalhes: Controle de orçamento' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText(/Plataforma web PaaS/i)).toBeInTheDocument();
    expect(screen.getByText('Kong API Gateway')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Detalhes: Golden Equation' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Fechar detalhes do projeto' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
