import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeLit — Typing Practice Through Classic Literature',
  description: 'Improve your typing speed with public domain books. Track WPM, earn badges, and complete novels while building a real skill.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b9a8948-0d26-4a0b-b260-73ea6c030ca7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
