import { Inter, Noto_Sans_Mono, Space_Grotesk } from 'next/font/google';
import { Provider } from '@/components/provider';
import type { Metadata } from 'next';
import './global.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const notoMono = Noto_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-noto-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://purpesec.github.io'),
  title: {
    default: 'Red2Blue Learning · Purpe',
    template: '%s · Red2Blue Learning',
  },
  description:
    'Ruta de aprendizaje y manual técnico de ciberseguridad en español: Fundamentos, Red Team, Blue Team, Análisis de malware y Writeups.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${notoMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen font-sans antialiased">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
