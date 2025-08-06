import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google" // Import Inter font
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] }) // Initialize Inter font

export const metadata: Metadata = {
  title: "Soykot Podder - ML Engineer Portfolio",
  description: "Portfolio of Soykot Podder, a Machine Learning Engineer specializing in ML, DL, and LLM Finetuning.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900`}>
        {" "}
        {/* Apply Inter font and colorful gradient to the body */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
