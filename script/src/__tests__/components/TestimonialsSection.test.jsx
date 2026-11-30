import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';

describe('TestimonialsSection', () => {
  it('renders Victor Machado testimonial with 01 / 01 counter and disabled controls for single item', () => {
    render(
      <AppProviders>
        <TestimonialsSection />
      </AppProviders>
    );

    expect(screen.getByText('Victor Machado')).toBeInTheDocument();
    expect(screen.getByText('Analista de Dados • Dotz')).toBeInTheDocument();
    expect(screen.getByText('01 / 01')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recomendação anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Próxima recomendação' })).toBeDisabled();
  });

  it('cycles forward and backward when multiple testimonials are provided', async () => {
    const user = userEvent.setup();
    const mockItems = [
      {
        id: 'first',
        name: 'Victor Machado',
        role: 'Analista de Dados',
        company: 'Dotz',
        avatar: '/images/selfies/null_user_photo.png',
        quote: 'Primeira recomendação de destaque.',
      },
      {
        id: 'second',
        name: 'Carla Mendes',
        role: 'Tech Lead',
        company: 'O2B',
        avatar: '/images/selfies/null_user_photo.png',
        quote: 'Segunda recomendação técnica.',
      },
    ];

    render(
      <AppProviders>
        <TestimonialsSection items={mockItems} />
      </AppProviders>
    );

    const prevButton = screen.getByRole('button', { name: 'Recomendação anterior' });
    const nextButton = screen.getByRole('button', { name: 'Próxima recomendação' });

    expect(screen.getByText('01 / 02')).toBeInTheDocument();
    expect(screen.getByText('Victor Machado')).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByText('02 / 02')).toBeInTheDocument();
    expect(screen.getByText('Carla Mendes')).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByText('01 / 02')).toBeInTheDocument();
    expect(screen.getByText('Victor Machado')).toBeInTheDocument();

    await user.click(prevButton);
    expect(screen.getByText('02 / 02')).toBeInTheDocument();
    expect(screen.getByText('Carla Mendes')).toBeInTheDocument();
  });

  it('falls back gracefully to initials when avatar image fails to load', () => {
    render(
      <AppProviders>
        <TestimonialsSection />
      </AppProviders>
    );

    const avatar = screen.getByRole('img', { name: 'Victor Machado' });
    fireEvent.error(avatar);

    expect(screen.getByText('VM')).toBeInTheDocument();
  });
});
