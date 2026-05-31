import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '../components/Navbar' // <-- Ajusta la ruta si tu Navbar está en otro lado
import Footer from '../components/Footer' // <-- Importamos el nuevo Footer

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Noticias De Puerto',
  description: 'Portal de noticias de Puerto Montt',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      {/* Añadimos flex y min-h-screen al body para que el footer siempre quede abajo */}
      <body className={`${inter.className} bg-gray-50 flex flex-col min-h-screen`}>
        <Navbar />
        
        {/* Aquí va el contenido de cada página (Inicio, Noticias, etc.) */}
        <div className="flex-grow">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  )
}