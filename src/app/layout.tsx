import '@/app/globals.css'
import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Sidebar } from '@/components/layout/Sidebar'
import { Footer } from '@/components/layout/Footer'
import { AnimatedBackground } from '@/components/ui/AnimatedBackground'

export const metadata: Metadata = {
  title: 'LongevAI - AI-Powered Health & Longevity',
  description: 'Track your habits, calculate biological age, and receive AI-powered health recommendations for longevity optimization.',
  keywords: ['longevity', 'health', 'AI', 'biological age', 'wellness'],
  openGraph: {
    type: 'website',
    url: 'https://longevai.com',
    title: 'LongevAI - Predict Your Future Health With AI',
    description: 'AI-powered preventive healthcare and longevity assistant',
    images: [
      {
        url: 'https://longevai.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-primary-black text-white antialiased">
        <AnimatedBackground />
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 lg:ml-0">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  )
}
