import Link from 'next/link';

export default function ContactoPage() {
  // 🔗 COLOCA AQUÍ TUS LINKS REALES DENTRO DE LAS COMILLAS:
  const FACEBOOK_URL = "https://www.facebook.com/share/18HGYcP2VY/";
  const INSTAGRAM_URL = "https://www.instagram.com/noticias_de_puerto?igsh=MWFmMzlidnIxMnR3cg==";
  const CORREO = "noticiasdepuertoofical@gmail.com";

  return (
    <main className="max-w-2xl mx-auto px-4 py-12 min-h-screen">
      <Link href="/" className="text-puerto-azul font-medium mb-6 inline-block hover:underline">
        ← Volver al Inicio
      </Link>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <span className="text-4xl">📱</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-3 mb-4">Contacto & Redes Sociales</h1>
        <p className="text-gray-600 mb-8">
          Síguenos en nuestras redes, envíanos tus denuncias ciudadanas o contáctanos para publicidad. ¡Estamos conectados contigo!
        </p>

        <div className="grid gap-4 max-w-md mx-auto text-left">
          {/* BOTÓN FACEBOOK */}
          <a 
            href={FACEBOOK_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-blue-50 hover:bg-blue-100 transition p-4 rounded-xl border border-blue-200 flex items-center gap-4 cursor-pointer"
          >
            <span className="text-3xl">📘</span>
            <div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Facebook</p>
              <p className="text-lg font-semibold text-gray-800">Visitar nuestra página</p>
            </div>
          </a>

          {/* BOTÓN INSTAGRAM */}
          <a 
            href={INSTAGRAM_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-pink-50 hover:bg-pink-100 transition p-4 rounded-xl border border-pink-200 flex items-center gap-4 cursor-pointer"
          >
            <span className="text-3xl">📸</span>
            <div>
              <p className="text-xs font-bold text-pink-600 uppercase tracking-wider">Instagram</p>
              <p className="text-lg font-semibold text-gray-800">Síguenos en Instagram</p>
            </div>
          </a>

          {/* BOTÓN CORREO (Abre la app de mail del celular o PC) */}
          <a 
            href={`mailto:${CORREO}`} 
            className="bg-gray-50 hover:bg-gray-100 transition p-4 rounded-xl border border-gray-200 flex items-center gap-4 cursor-pointer"
          >
            <span className="text-3xl">✉️</span>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Correo Electrónico</p>
              <p className="text-lg font-semibold text-puerto-azul">{CORREO}</p>
            </div>
          </a>
        </div>
      </div>
    </main>
  );
}