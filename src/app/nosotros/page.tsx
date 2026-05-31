import Link from 'next/link';

export default function NosotrosPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 min-h-screen">
      <Link href="/" className="text-puerto-azul font-medium mb-6 inline-block hover:underline">← Volver al Inicio</Link>
      
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 border-puerto-verde pb-2">
          Quiénes Somos
        </h1>
        
        <p className="text-gray-700 text-lg leading-relaxed mb-4 font-semibold">
          Bienvenido a Noticias De Puerto, el principal portal digital de información independiente de la comuna y la región.
        </p>
        
        <h2 className="text-xl font-bold text-puerto-azul mt-6 mb-2">Nuestra Historia</h2>
        <p className="text-gray-600 text-base leading-relaxed mb-4">
          Nacimos con el firme propósito de democratizar la información local, brindando un espacio donde los sucesos de nuestra comunidad sean los verdaderos protagonistas. En un ecosistema medial centralizado, nos enfocamos en reportar lo que verdaderamente le importa al vecino de Puerto Montt: economía local, deporte comunal, avisos de utilidad y el acontecer nacional desde una mirada regional.
        </p>

        <h2 className="text-xl font-bold text-puerto-azul mt-6 mb-2">Más que Noticias</h2>
        <p className="text-gray-600 text-base leading-relaxed mb-4">
          Creemos firmemente en el servicio social. Por eso, además de coberturas de prensa diarias, nuestro portal funciona como un nexo para la comunidad mediante nuestro apartado especializado de <strong>Ofertas de Trabajo Locales</strong>, apoyando de forma activa a la reactivación económica y empleabilidad de nuestra gente.
        </p>
      </div>
    </main>
  );
}