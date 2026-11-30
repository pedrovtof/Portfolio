import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import HomePage from '@/app/page';

describe('HomePage integration', () => {
  it('renders every Obsidian Studio portfolio section with Pedro Fonseca real content', () => {
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );

    // Hero
    expect(screen.getByRole('heading', { level: 1, name: 'Pedro Fonseca' })).toBeInTheDocument();
    expect(screen.getByText('Disponível para projetos & consultoria')).toBeInTheDocument();
    expect(screen.getByText('Desenvolvedor')).toBeInTheDocument();
    expect(screen.getByText('Adm Banco de dados')).toBeInTheDocument();
    expect(screen.getByText('15+ Instâncias GCP & OCI')).toBeInTheDocument();

    // About & Socials
    expect(screen.getByRole('heading', { name: 'Sobre mim' })).toBeInTheDocument();
    expect(screen.getByText('Brasília, DF')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/pedrovotf/'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/pedrovtof'
    );

    // Tech stack
    expect(screen.getByRole('heading', { name: 'Tecnologias' })).toBeInTheDocument();
    for (const techName of [
      'JavaScript',
      'Python',
      'Java',
      'React',
      'Next.js',
      'SQL Server',
      'PostgreSQL',
      'MySQL',
    ]) {
      expect(screen.getByRole('heading', { name: techName })).toBeInTheDocument();
    }

    // Projects
    expect(screen.getByRole('heading', { name: 'Projetos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Controle de orçamento' })).toBeInTheDocument();

    // Experiences
    expect(screen.getByRole('heading', { name: 'Experiências' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'O2B' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Dotz' })).toBeInTheDocument();

    // Testimonials & Contact & Footer
    expect(screen.getByRole('heading', { name: 'Recomendações' })).toBeInTheDocument();
    expect(screen.getByText('Victor Machado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contato' })).toBeInTheDocument();
    expect(screen.getByText('©pedrovotf')).toBeInTheDocument();
  });

  it('translates the entire page when switching language to English', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );

    await user.click(screen.getByRole('button', { name: 'Selecionar idioma' }));
    await user.click(screen.getByRole('menuitemradio', { name: 'English' }));

    expect(screen.getByText('Available for projects & consulting')).toBeInTheDocument();
    expect(screen.getByText('Database Administrator')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Technologies' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Budget Control' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Work Experiences' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recommendations' })).toBeInTheDocument();
    expect(screen.getByText('Data Analyst • Dotz')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
  });

  it('gracefully falls back when brand or technology images fail to load', () => {
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );

    const o2bImg = screen.getByRole('img', { name: 'O2B' });
    fireEvent.error(o2bImg);
    expect(screen.getAllByText('O2B').length).toBeGreaterThanOrEqual(2);

    const jsImg = screen.getByRole('img', { name: 'JavaScript' });
    fireEvent.error(jsImg);
    expect(screen.getByText('JS')).toBeInTheDocument();
  });
});
