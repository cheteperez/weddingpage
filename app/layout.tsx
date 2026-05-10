// SERVER
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'WeddingPage — La página web de vuestra boda',
  description: 'Crea en minutos una página web elegante para vuestra boda con mapas, ubicaciones y datos de regalo.',
  openGraph: {
    title: 'WeddingPage — La página web de vuestra boda',
    description: 'Crea en minutos una página web elegante para vuestra boda con mapas, ubicaciones y datos de regalo.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
