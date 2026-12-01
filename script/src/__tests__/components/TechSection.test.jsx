import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { TechSection } from '@/components/sections/TechSection';

describe('TechSection', () => {
  it('renders four categorized engineering groups without Java', () => {
    render(
      <AppProviders>
        <TechSection />
      </AppProviders>
    );

    expect(screen.getByRole('heading', { name: '// Backend & Frontend' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Dados & Cache' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '// Cloud & DevOps' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: '// Arquitetura, Observabilidade & AI-First' })
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'C# / .NET' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Python' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Node.js' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Docker' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kubernetes (K8s)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kong API Gateway' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'AI-First & MCP' })).toBeInTheDocument();

    expect(screen.queryByRole('heading', { name: 'Java' })).not.toBeInTheDocument();
  });

  it('renders monospace badges directly when iconPath is null and falls back on image error', () => {
    render(
      <AppProviders>
        <TechSection />
      </AppProviders>
    );

    // Direct badges for technologies without PNG assets
    expect(screen.getByText('ND')).toBeInTheDocument();
    expect(screen.getByText('K8')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'Node.js' })).not.toBeInTheDocument();

    // PNG icon falls back cleanly to monospace badge on error
    const csharpImg = screen.getByRole('img', { name: 'C# / .NET' });
    fireEvent.error(csharpImg);
    expect(screen.getByText('C#')).toBeInTheDocument();
  });
});
