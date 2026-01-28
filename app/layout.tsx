import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Kodryx AI Innovation Lab - AI Solutions for Enterprise Transformation',
  description: 'Kodryx AI Innovation Lab - AI-enabled organization offering Voice AI Agents and Vision AI solutions. Transform your business with intelligent automation and document intelligence.',
  keywords: 'AI Innovation, Voice AI Agents, Vision AI, OCR, Document Intelligence, AI Automation, Enterprise AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${spaceGrotesk.className}`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

