import type {Metadata} from 'next';
import {Cormorant_Garamond, Plus_Jakarta_Sans} from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kit Cronograma Capilar Profissional | MF Cosméticos Profissionais',
  description:
    'Conheça o Kit Cronograma Capilar profissional da MF Cosméticos: cinco itens para compor protocolos de cuidado capilar no salão. Consulte condições pelo WhatsApp.',
  openGraph: {
    title: 'Kit Cronograma Capilar Profissional | MF Cosméticos Profissionais',
    description:
      'Conheça os itens do kit profissional e consulte preço, disponibilidade e condições comerciais com a MF Cosméticos.',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-[#090a0f] text-[#f3f4f6] font-sans antialiased selection:bg-[#d4af37]/30 selection:text-[#fef08a] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
