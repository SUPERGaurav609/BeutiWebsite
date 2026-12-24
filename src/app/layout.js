import AuthModal from '@/components/auth/AuthModal'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import './globals.css'

export const metadata = {
  title: 'Outline Belle | Luxury Skincare & Beauty',
  description: 'Clean, dermatologically tested skincare essentials by Outline Belle.',
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#fdf9f4] font-sans text-[#2b1d1b] antialiased">
        <Header />
        {children}
        <Footer />
        <AuthModal />
      </body>
    </html>
  )
}
