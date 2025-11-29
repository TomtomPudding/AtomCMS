import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AtomCMS',
  description: 'シンプルで使いやすいコンテンツ管理システム'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
