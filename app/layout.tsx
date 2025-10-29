import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Hello Coffee - Direct Crypto Tips for Creators',
  description: 'Support creators directly with crypto tips on BSC - no middlemen, instant payouts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-gray-50`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
