import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Rotahr — Venue Management for UK Hospitality",
  description:
    "One app to run your entire venue. Rotas, clock-in, reservations, bookkeeping, payroll, team messaging and more. Built for UK pubs, restaurants, hotels and bars.",
  openGraph: {
    title: "Rotahr — Venue Management for UK Hospitality",
    description:
      "Rotas, clock-in, reservations, bookkeeping, payroll, team messaging and more — all in one place. Starting at £69/month incl. VAT.",
    url: "https://uk.rotahr.com",
    siteName: "Rotahr",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotahr — Venue Management for UK Hospitality",
    description: "One app to run your entire pub, restaurant or hotel. From £69/month incl. VAT.",
  },
  alternates: {
    canonical: "https://uk.rotahr.com",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  )
}
