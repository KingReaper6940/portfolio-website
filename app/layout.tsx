import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

const title = "Vrishn Viswa"
const description = "I study AI engineering at Penn State and data science at IIT Madras. Here’s what I’m building and contributing to open source."
const image = "/images/old-main.webp"

export const metadata: Metadata = {
  metadataBase: new URL("https://vrishnviswa.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://vrishnviswa.com",
    siteName: title,
    images: [{ url: image, width: 1340, height: 893, alt: "Penn State’s Old Main in blue ink" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  icons: {
    icon: "/vvs-logo.jpg",
    shortcut: "/vvs-logo.jpg",
    apple: "/vvs-logo.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
