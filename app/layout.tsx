import type { Metadata } from 'next'
import Footer from '../components/Footer'
import HeaderNav from '../components/HeaderNav'
import WhatsAppButton from '../components/WhatsAppButton'
import './globals.css'

export const metadata: Metadata = {
  title: 'Serviços Elétricos | Clone React',
  description: 'Projeto React que replica a experiência de um site de serviços elétricos.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-display">
        <HeaderNav />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
