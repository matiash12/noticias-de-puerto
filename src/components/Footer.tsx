import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-puerto-azul text-white pt-10 pb-6 border-t-4 border-puerto-verde mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Columna 1: Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Noticias De Puerto</h3>
            <p className="text-sm text-blue-200 leading-relaxed mb-4">
              Tu portal de información independiente. Entregando el acontecer local, nacional y deportivo con compromiso y veracidad.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-puerto-verde">Secciones</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><Link href="/categoria/Puerto Montt" className="hover:text-white transition">Puerto Montt</Link></li>
              <li><Link href="/categoria/Nacional" className="hover:text-white transition">Nacional</Link></li>
              <li><Link href="/categoria/Deportes" className="hover:text-white transition">Deportes</Link></li>
              <li><Link href="/trabajos" className="hover:text-white transition">Ofertas de Trabajo</Link></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-puerto-verde">Contacto</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>✉️ noticiasdepuertoofical@gmail.com</li>
              <li></li>
              <li className="pt-2">
                <Link href="/contacto" className="text-white font-bold hover:underline">
                  Ver Redes Sociales →
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Línea divisoria y Copyright */}
        <div className="border-t border-blue-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-blue-300">
          <p>© {new Date().getFullYear()} Noticias De Puerto. Todos los derechos reservados.</p>
          <div className="mt-2 md:mt-0 space-x-4">
            <Link href="/nosotros" className="hover:text-white">Quiénes Somos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}