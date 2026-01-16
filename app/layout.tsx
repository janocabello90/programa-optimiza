import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'OPTIMIZA - De clínica dependiente a negocio rentable en 90 días',
  description: 'Programa 1:1 cerrado para dueños de clínicas que facturan entre 100K y 500K. Reestructura tu clínica sin trabajar más horas ni crecer en volumen.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
