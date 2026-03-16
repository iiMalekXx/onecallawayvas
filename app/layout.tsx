import type { Metadata } from 'next'
import { Orbitron, Rajdhani } from 'next/font/google'
import FloatingMoneyBackground from '@/components/FloatingMoneyBackground'
import MotionProvider from '@/components/MotionProvider'
import StructuredData from '@/components/StructuredData'
import './globals.css'

const orbitron = Orbitron({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-orbitron'
})

const rajdhani = Rajdhani({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani'
})

export const metadata: Metadata = {
  title: 'One Call Away - Real Estate Cold Calling & Virtual Assistants',
  description: 'Premium real-estate virtual assistant and cold-calling agency founded by active wholesalers. Built by deal makers, for deal makers. Get trained VAs who understand the deal game.',
  keywords: 'real estate, cold calling, virtual assistants, wholesaling, property investment, lead generation, real estate VAs, cold calling services',
  
  // Favicon and Icons
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', type: 'image/png' }
    ],
  },
  
  // Open Graph for Social Media Sharing
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://onecallawayvas.com',
    siteName: 'One Call Away VAs',
    title: 'One Call Away - Real Estate Cold Calling & Virtual Assistants',
    description: 'Premium real-estate virtual assistant and cold-calling agency founded by active wholesalers. Built by deal makers, for deal makers.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'One Call Away VAs Logo',
      }
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    site: '@onecallawayvas',
    title: 'One Call Away - Real Estate Cold Calling & Virtual Assistants',
    description: 'Premium real-estate virtual assistant and cold-calling agency founded by active wholesalers. Built by deal makers, for deal makers.',
    images: ['/og-image.png'],
  },
  
  // Additional Meta
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#1077FE',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <StructuredData />
      </head>
        <body className={`font-sans`}>
          <MotionProvider>
            {/* Floating Money Background */}
            <FloatingMoneyBackground />
          
            {children}
          </MotionProvider>
        </body>
    </html>
  )
}
