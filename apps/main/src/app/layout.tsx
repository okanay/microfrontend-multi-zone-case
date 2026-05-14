import type { Metadata } from 'next'
import { geistSans, geistMono } from '@repo/next/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: '[CASE] Defacto Multifrontend App',
  description: 'This app developed for a case of job interview',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="bg-my-pink">{children}</body>
    </html>
  )
}
