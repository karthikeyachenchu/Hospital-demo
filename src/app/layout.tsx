import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedCare Hospital | Excellence in Healthcare',
  description: 'World-class healthcare services with cutting-edge technology and compassionate care. Book your appointment today with our expert medical professionals.',
  keywords: 'hospital, healthcare, medical, doctors, emergency care, surgery, pediatrics, cardiology',
  openGraph: {
    title: 'MedCare Hospital | Excellence in Healthcare',
    description: 'World-class healthcare services with cutting-edge technology and compassionate care.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-gray-50 font-sans">
        {children}
      </body>
    </html>
  )
}
