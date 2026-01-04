import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
