import { supabase } from '../../lib/supabase';

// Esta línea obliga a Next.js a recargar la base de datos siempre que alguien entra
export const revalidate = 0; 

export default async function TrabajosPage() {
  // Cambiamos 'fecha_publicacion' por 'created_at' que es la columna real en Supabase
  const { data: trabajos, error } = await supabase
    .from('trabajos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error al cargar los empleos:", error.message);
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-2 border-l-4 border-puerto-verde pl-3">
        Ofertas de Trabajo Locales
      </h1>
      <p className="text-gray-600 mb-8">Encuentra nuevas oportunidades laborales en la región.</p>

      {(!trabajos || trabajos.length === 0) ? (
        <p className="text-gray-500 bg-gray-50 p-6 rounded-xl border text-center">No hay ofertas de trabajo publicadas en este momento.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trabajos.map((trabajo: any) => (
            <div key={trabajo.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col">
              
              {/* Aquí mostramos la IMAGEN que subiste desde el panel */}
              {trabajo.imagen_url && (
                <div className="w-full h-64 bg-gray-100 relative">
                  <img 
                    src={trabajo.imagen_url} 
                    alt={trabajo.titulo} 
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              
              <div className="p-5 flex-1 flex flex-col justify-between">
                <h2 className="text-lg font-bold text-puerto-azul mb-4 leading-snug">{trabajo.titulo}</h2>
                <p className="text-xs text-gray-400 font-medium">
                  Publicado: {new Date(trabajo.created_at).toLocaleDateString('es-CL')}
                </p>
              </div>
              
            </div>
          ))}
        </div>
      )}
    </main>
  );
}