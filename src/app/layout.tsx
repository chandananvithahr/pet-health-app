import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PetCheck AI — AI Vet Symptom Checker for Dogs & Cats',
  description:
    "Upload a photo of your pet's skin condition and get an instant AI-powered triage. Find out if you need to see a vet — in 30 seconds. Free to start.",
  keywords: ['pet health', 'dog symptom checker', 'cat vet app', 'pet skin condition', 'AI vet'],
  openGraph: {
    title: 'PetCheck AI — AI Vet Symptom Checker',
    description: "Is your pet's skin condition serious? Find out in 30 seconds.",
    type: 'website',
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
