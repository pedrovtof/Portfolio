import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import HomePage from '@/app/page';

describe('HomePage integration', () => {
  it('renders every portfolio section with Pedro Fonseca updated real content', () => {
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );

    // Hero
    expect(screen.getByRole('heading', { level: 1, name: 'Pedro Fonseca' })).toBeInTheDocument();
    expect(screen.getByText('Disponível para projetos & consultoria')).toBeInTheDocument();
    expect(screen.getByText('Desenvolvedor Back-end', { selector: 'span' })).toBeInTheDocument();
    expect(screen.getByText('DBA / DBRE Multicloud')).toBeInTheDocument();
    expect(screen.getByText('DevOps & AI-First')).toBeInTheDocument();
    expect(screen.getByText('BACKEND & MULTICLOUD')).toBeInTheDocument();
    expect(screen.getByText('C# • Python • K8s • GCP & OCI')).toBeInTheDocument();

    // About & Socials
    expect(screen.getByRole('heading', { name: 'Sobre mim' })).toBeInTheDocument();
    expect(screen.getByText('Mogi das Cruzes, SP')).toBeInTheDocument();
    expect(screen.queryByText(/Bras[íi]lia, DF/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/pedrovotf/'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/pedrovtof'
    );

    // Categorized Tech stack (without Java)
    expect(screen.getByRole('heading', { name: 'Tecnologias' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Backend & Frontend' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Dados & Cache' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Cloud & DevOps' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: '// Arquitetura, Observabilidade & AI-First' })
    ).toBeInTheDocument();

    for (const techName of [
      'C# / .NET',
      'Python',
      'Node.js',
      'JavaScript',
      'React & Next.js',
      'Tailwind & MUI',
      'SQL Server',
      'PostgreSQL',
      'MySQL',
      'OracleDB',
      'Redis',
      'ClickHouse & MongoDB',
      'Google Cloud (GCP)',
      'Oracle Cloud (OCI)',
      'AWS',
      'Docker',
      'Kubernetes (K8s)',
      'Terraform & CI/CD',
      'Kong API Gateway',
      'Grafana & Prometheus',
      'Linux',
      'AI-First & MCP',
    ]) {
      expect(screen.getByRole('heading', { name: techName })).toBeInTheDocument();
    }
    expect(screen.queryByRole('heading', { name: 'Java' })).not.toBeInTheDocument();

    // Projects (4 updated projects, without Golden Equation)
    expect(screen.getByRole('heading', { name: 'Projetos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Easy Fin' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Selo Fácil' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nievo-AI' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nievo-Sofia' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Golden Equation' })).not.toBeInTheDocument();

    // Experience, Education, Languages & Certifications
    expect(screen.getByRole('heading', { name: 'Experiências' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Dotz' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Navya — Projeto Selo Fácil' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'O2B' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Análise e Desenvolvimento de Sistemas (CST)' })
    ).toBeInTheDocument();
    expect(screen.getByText('Universidade Cruzeiro do Sul')).toBeInTheDocument();
    expect(screen.getByText('Fev 2023 – Jun 2026')).toBeInTheDocument();
    expect(screen.getByText('Concluído')).toBeInTheDocument();
    expect(screen.queryByText(/Previs[ãa]o/i)).not.toBeInTheDocument();
    expect(screen.getByText('Google Cloud Computing Foundations')).toBeInTheDocument();

    // Testimonials & Contact & Footer
    expect(screen.getByRole('heading', { name: 'Recomendações' })).toBeInTheDocument();
    expect(screen.getByText('Victor Machado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contato' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Entrar em contato' })).toHaveAttribute(
      'href',
      '#contato'
    );
    expect(document.getElementById('contato')).toBeInTheDocument();
    expect(screen.getByText('©pedrovotf')).toBeInTheDocument();
    expect(screen.getByText('Engenharia Backend, Cloud & Dados')).toBeInTheDocument();
    expect(screen.queryByText(/obsidian studio/i)).not.toBeInTheDocument();
  });

  it('translates the entire page when switching language to English and Spanish', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );

    // Switch to English
    await user.click(screen.getByRole('button', { name: 'Selecionar idioma' }));
    await user.click(screen.getByRole('menuitemradio', { name: 'English' }));

    expect(screen.getByText('Available for projects & consulting')).toBeInTheDocument();
    expect(screen.getByText('Multicloud DBA / DBRE')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByText('Mogi das Cruzes, SP')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Technologies' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Data & Caching' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByText('Private Code')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Work Experiences' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Navya — Selo Fácil Project' })).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recommendations' })).toBeInTheDocument();
    expect(screen.getByText('Data Analyst • Dotz')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
    expect(screen.getByText('Backend, Cloud & Data Engineering')).toBeInTheDocument();
    expect(screen.queryByText(/obsidian studio/i)).not.toBeInTheDocument();
    expect(document.title).toBe('Pedro Fonseca — Backend Developer & Cloud DBA / DBRE');

    // Switch to Spanish
    await user.click(screen.getByRole('button', { name: 'Select language' }));
    await user.click(screen.getByRole('menuitemradio', { name: 'Español' }));

    expect(screen.getByText('Disponible para proyectos y consultoría')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sobre mí' })).toBeInTheDocument();
    expect(screen.getByText('Mogi das Cruzes, SP')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Tecnologías' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Datos y Caché' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Proyectos' })).toBeInTheDocument();
    expect(screen.getByText('Sitio Oficial')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Experiencias' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Navya — Proyecto Selo Fácil' })).toBeInTheDocument();
    expect(screen.getByText('Finalizado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recomendaciones' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument();
    expect(screen.getByText('Ingeniería Backend, Cloud y Datos')).toBeInTheDocument();
    expect(screen.queryByText(/obsidian studio/i)).not.toBeInTheDocument();
    expect(document.title).toBe('Pedro Fonseca — Desarrollador Backend y DBA / DBRE Cloud');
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
