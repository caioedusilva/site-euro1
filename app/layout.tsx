import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import AIChatbot from '@/components/ai-chatbot'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'EUROTREINO - Fitness & Vestuário de Alta Performance',
  description: 'Roupas fitness agressivas e modernas para quem busca performance e estilo. Treinos IA, dietas personalizadas e comunidade fitness.',
  generator: 'v0.app',
  openGraph: {
    title: 'EUROTREINO - Fitness & Vestuário de Alta Performance',
    description: 'Roupas fitness agressivas e modernas para quem busca performance e estilo.',
    url: 'https://www.eurotreino.com.br',
    siteName: 'EUROTREINO',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EUROTREINO',
    description: 'Fitness & Vestuário de Alta Performance',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
        <AIChatbot />
        <Analytics />
      </body>
    </html>
  )
}
