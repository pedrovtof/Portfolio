import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { ExperienceSection } from '@/components/sections/ExperienceSection';

describe('ExperienceSection', () => {
  it('renders companies in reverse chronological order with multi-role progressions', () => {
    render(
      <AppProviders>
        <ExperienceSection />
      </AppProviders>
    );

    const companyHeadings = screen
      .getAllByRole('heading', { level: 3 })
      .filter((heading) => !heading.textContent.startsWith('//'));

    expect(companyHeadings.map((heading) => heading.textContent)).toEqual([
      'Dotz',
      'Navya — Projeto Selo Fácil',
      'O2B',
    ]);

    // Dotz dual role progression
    expect(screen.getByRole('heading', { name: 'Desenvolvedor Back-end' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Administrador de Banco de Dados (DBA / DBRE)' })
    ).toBeInTheDocument();
    expect(screen.getByText('Mar 2026 – Atual')).toBeInTheDocument();
    expect(screen.getByText('Fev 2024 – Mar 2026')).toBeInTheDocument();

    // Navya monogram and Tech Lead role
    expect(screen.getByText('NV')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Engenheiro de Software Full Stack (Tech Lead)' })
    ).toBeInTheDocument();

    // O2B dual role progression
    expect(
      screen.getByRole('heading', { name: 'Analista de Sistemas / Analista de Suporte' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Estagiário de Tecnologia' })).toBeInTheDocument();
  });

  it('renders completed ADS degree, languages, and all four certifications', () => {
    render(
      <AppProviders>
        <ExperienceSection />
      </AppProviders>
    );

    expect(
      screen.getByRole('heading', { name: 'Análise e Desenvolvimento de Sistemas (CST)' })
    ).toBeInTheDocument();
    expect(screen.getByText('Universidade Cruzeiro do Sul')).toBeInTheDocument();
    expect(screen.getByText('Fev 2023 – Jun 2026')).toBeInTheDocument();
    expect(screen.getByText('Concluído')).toBeInTheDocument();
    expect(screen.queryByText(/Previs[ãa]o/i)).not.toBeInTheDocument();

    expect(screen.getByText('Português')).toBeInTheDocument();
    expect(screen.getByText('Nativo')).toBeInTheDocument();
    expect(screen.getByText('Inglês')).toBeInTheDocument();
    expect(screen.getByText('Intermediário B1 — CCAA / EF SET')).toBeInTheDocument();

    expect(screen.getByText('Google Cloud Computing Foundations')).toBeInTheDocument();
    expect(screen.getByText('Agile Projects in SCRUM')).toBeInTheDocument();
    expect(
      screen.getByText('C# Foundations — Literal & Variable Values (Microsoft)')
    ).toBeInTheDocument();
    expect(screen.getByText('Vibe Coding')).toBeInTheDocument();
  });

  it('gracefully falls back to company name when Dotz or O2B logos fail to load', () => {
    render(
      <AppProviders>
        <ExperienceSection />
      </AppProviders>
    );

    fireEvent.error(screen.getByRole('img', { name: 'Dotz' }));
    expect(screen.getAllByText('Dotz').length).toBeGreaterThanOrEqual(2);

    fireEvent.error(screen.getByRole('img', { name: 'O2B' }));
    expect(screen.getAllByText('O2B').length).toBeGreaterThanOrEqual(2);
  });
});
