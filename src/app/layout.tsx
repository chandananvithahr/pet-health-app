import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PawScan — AI Pet Health Check',
  description:
    "Upload a photo of your pet's skin condition and get an instant AI-powered triage. Find out if you need to see a vet — in 30 seconds. Free to start.",
  keywords: ['pet health', 'dog symptom checker', 'cat vet app', 'pet skin condition', 'AI vet', 'PawScan'],
  openGraph: {
    title: 'PawScan — AI Pet Health Check',
    description: "Is your pet's skin condition serious? Find out in 30 seconds.",
    type: 'website',
    siteName: 'PawScan',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PawScan — AI Pet Health Check',
    description: "Is your pet's skin condition serious? Find out in 30 seconds.",
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
