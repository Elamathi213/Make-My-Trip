import type { Metadata, Viewport } from "next"
import { Inter, DM_Sans } from "next/font/google"
import { Providers } from "@/components/providers"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })

export const metadata: Metadata = {
  title: "TripGo - Book Flights & Hotels",
  description:
    "Book flights, hotels, and holiday packages at the best prices. Explore popular destinations and get AI-powered recommendations.",
}

export const viewport: Viewport = {
  themeColor: "#e8592b",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSans.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
