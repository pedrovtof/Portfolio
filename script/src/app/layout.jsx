import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { AppProviders } from '@/providers/AppProviders';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Pedro Fonseca — Desenvolvedor Back-end & DBA / DBRE Cloud',
  description:
    'Portfólio de Pedro Fonseca: desenvolvimento back-end escalável em C#/.NET, Python e Node.js, arquitetura de dados multicloud (GCP, OCI & AWS), DevOps e engenharia AI-First.',
  icons: {
    icon: '/favicon.ico',
  },
};

/**
 * Root Next.js App Router layout that loads the Obsidian Studio Google Fonts
 * (Space Grotesk, Inter, JetBrains Mono), initializes default dark styling,
 * and mounts client-side theme and language providers.
 *
 * @param {object} props - Layout properties.
 * @param {React.ReactNode} props.children - Active page content.
 * @returns {JSX.Element} Root HTML document shell.
 */
export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-canvas text-on-surface font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
