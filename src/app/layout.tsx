import type { Metadata } from 'next';
import { Poppins, Barlow_Condensed } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-barlow',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gráfica D&D — Serviços gráficos em geral',
  description:
    'Fotocópias, cartões, carimbos, encadernação, plastificação e muito mais. Humaitá, Amazonas.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${barlow.variable}`}>
      <body className="font-sans text-ink-900 bg-paper">{children}</body>
    </html>
  );
}
