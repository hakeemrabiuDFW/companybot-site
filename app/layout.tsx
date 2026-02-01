import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CompanyBot - Your Unfair Advantage in the C-Suite',
  description: 'Enterprise AI that transforms how Fortune 500 leaders make decisions. Board prep, M&A analysis, scenario planning, and strategic dashboards.',
  keywords: 'AI, C-suite, enterprise, board prep, M&A, scenario planning, executive dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
