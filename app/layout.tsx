import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lean Canvas to PowerPoint Generator',
  description: 'Generate PowerPoint presentations from Lean Canvas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
