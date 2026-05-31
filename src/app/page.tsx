import { supabase } from '../lib/supabase';
import Link from 'next/link';
export const dynamic = 'force-dynamic';

// Esta función se ejecuta en el servidor antes de cargar la página (Server Component)
async function getNoticias() {
  const { data, error } = await supabase
    .from('noticias')
    .select('*')
    .order('fecha_publicacion', { ascending: false }); // Las más nuevas primero

  if (error) {
    console.error('Error al traer noticias:', error);
    return [];
  }

  return data;
}

export default async function Home() {
  const noticiasReales = await getNoticias();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Título de la sección */}
      <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-puerto-verde pl-3">
        Últimas Noticias
      </h2>

      {/* Si no hay noticias en la base de datos */}
      {noticiasReales.length === 0 && (
        <p className="text-gray-500">No hay noticias publicadas en este momento.</p>
      )}

      {/* Grilla de noticias reales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {noticiasReales.map((noticia: any) => (
          <div key={noticia.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
            <div>
              {/* Imagen de la noticia */}
              {noticia.imagen_url && (
                <img 
                  src={noticia.imagen_url} 
                  alt={noticia.titulo} 
                  className="w-full h-48 object-cover" 
                />
              )}
              
              {/* Contenido de la tarjeta */}
              <div className="p-5">
                <span className="text-sm font-semibold text-puerto-azul uppercase tracking-wider">
                  {noticia.categoria}
                </span>
                <h3 className="mt-2 text-xl font-bold text-gray-900 leading-tight">
                  {noticia.titulo}
                </h3>
                <p className="mt-2 text-gray-600 line-clamp-2 text-sm">
                  {noticia.resumen}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <p className="text-xs text-gray-400">
                {new Date(noticia.fecha_publicacion).toLocaleDateString('es-CL', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
              
              {/* Botón para leer más */}
             
              <Link 
                href={`/noticia/${noticia.id}`}
                className="mt-4 text-puerto-verde font-medium hover:underline text-sm block"
              >
                Leer noticia completa →
              </Link>
            </div>
          </div>
        ))}

      </div>
    </main>
  );
}