import './globals.css'
import { Header } from '@/widgets/Header/Header'
import { Footer } from '@/widgets/Footer/Footer'

export const metadata = {
  title: 'ImageGallery - Онлайн галерея изображений',
  description: 'Откройте для себя лучшие изображения с поиском и фильтрацией',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main className="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}