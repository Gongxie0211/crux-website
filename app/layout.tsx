import type { Metadata } from 'next'
import './globals.css'
import LangProvider from './components/LangProvider'
import Nav from './components/Nav'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: 'CRUX | Building Asset Protection. Japanese Precision.',
  description: "CRUX is a building asset protection specialist serving Japanese property owners with overseas real estate. Exclusive provider of XOP — Japan's first penetrating fluorine-based exterior coating.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <LangProvider>
          <Nav />
          <main className="pt-16">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  )
}
