import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/providers/AppProviders';
import { Navbar } from '@/components/layout/Navbar';

/**
 * Renders the Navbar wrapped in ThemeProvider and LanguageProvider.
 *
 * @returns {ReturnType<typeof render>} Testing Library render utilities.
 */
function renderNavbar() {
  return render(
    <AppProviders>
      <Navbar />
    </AppProviders>
  );
}

describe('Navbar', () => {
  it('renders all six navigation links in Portuguese by default', () => {
    renderNavbar();

    expect(screen.getByRole('link', { name: 'Sobre mim' })).toHaveAttribute('href', '#sobre-mim');
    expect(screen.getByRole('link', { name: 'Tecnologias' })).toHaveAttribute('href', '#tecnologias');
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '#projetos');
    expect(screen.getByRole('link', { name: 'Experiência' })).toHaveAttribute('href', '#experiencia');
    expect(screen.getByRole('link', { name: 'Recomendações' })).toHaveAttribute('href', '#recomendacoes');
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato');
  });

  it('toggles between dark and light themes and persists preference in localStorage', async () => {
    const user = userEvent.setup();
    renderNavbar();

    const themeButton = screen.getByRole('button', { name: 'Alternar tema' });
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await user.click(themeButton);
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');

    await user.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');
  });

  it('switches language between pt-BR, en, and es and persists preference in localStorage', async () => {
    const user = userEvent.setup();
    renderNavbar();

    await user.click(screen.getByRole('button', { name: 'Selecionar idioma' }));
    await user.click(screen.getByRole('menuitemradio', { name: 'English' }));

    expect(screen.getByRole('link', { name: 'About Me' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('portfolio-locale')).toBe('en');

    await user.click(screen.getByRole('button', { name: 'Select language' }));
    await user.click(screen.getByRole('menuitemradio', { name: 'Español' }));

    expect(screen.getByRole('link', { name: 'Sobre mí' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es');
    expect(window.localStorage.getItem('portfolio-locale')).toBe('es');
  });

  it('hydrates saved theme and locale from localStorage on initial load', () => {
    window.localStorage.setItem('portfolio-theme', 'light');
    window.localStorage.setItem('portfolio-locale', 'en');

    renderNavbar();

    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(screen.getByRole('link', { name: 'About Me' })).toBeInTheDocument();
  });

  it('opens and closes the mobile navigation drawer and supports scroll-to-top', async () => {
    const user = userEvent.setup();
    renderNavbar();

    const menuButton = screen.getByRole('button', { name: 'Abrir menu de navegação' });
    expect(document.getElementById('mobile-navigation-drawer')).not.toBeInTheDocument();

    await user.click(menuButton);
    expect(document.getElementById('mobile-navigation-drawer')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Voltar ao topo' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(document.getElementById('mobile-navigation-drawer')).not.toBeInTheDocument();
  });

  it('highlights the active section link when scrolling past a section anchor', () => {
    render(
      <AppProviders>
        <Navbar />
        <section id="sobre-mim" />
        <section id="projetos" />
      </AppProviders>
    );

    const sobreSection = document.getElementById('sobre-mim');
    const projetosSection = document.getElementById('projetos');
    Object.defineProperty(sobreSection, 'offsetTop', { value: 300, configurable: true });
    Object.defineProperty(projetosSection, 'offsetTop', { value: 900, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 800, configurable: true });

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('aria-current', 'location');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});
