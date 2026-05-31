import { supabase } from '../../../lib/supabase';
import Link from 'next/link';

async function getNoticiasPorCategoria(categoriaNombre: string) {
  // Decodificamos el texto por si tiene espacios o tildes en la URL
  const categoriaFormateada = decodeURIComponent(categoriaNombre);

  const { data, error } = await supabase
    .from('noticias')
    .select('*')
    .eq('categoria', categoriaFormateada) // 🔍 AQUÍ SE HACE EL FILTRO
    .order('fecha_publicacion', { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }
  return data;
}

export default async function PaginaCategoria({ params }: { params: { nombre: string } }) {
  const { nombre } = await params;
  const categoriaReal = decodeURIComponent(nombre);
  const noticiasFiltradas = await getNoticiasPorCategoria(nombre);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      {/* Botón Volver */}
      <Link href="/" className="text-puerto-azul hover:text-puerto-verde text-sm font-medium mb-6 inline-block">
        ← Volver al Inicio
      </Link>

      {/* Título de la Categoría */}
      <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-puerto-verde pl-3 capitalize">
        Categoría: {categoriaReal}
      </h2>

      {noticiasFiltradas.length === 0 && (
        <p className="text-gray-500 bg-gray-50 p-6 rounded-xl border border-dashed border-gray-200">
          No hay noticias publicadas en la categoría <strong className="lowercase">{categoriaReal}</strong> actualmente.
        </p>
      )}

      {/* Grilla de Noticias Filtradas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {noticiasFiltradas.map((noticia: any) => (
          <div key={noticia.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
            <div>
              {noticia.imagen_url && (
                <img src={noticia.imagen_url} alt={noticia.titulo} className="w-full h-48 object-cover" />
              )}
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
                  day: 'numeric', month: 'long', year: 'numeric'
                })}
              </p>
              <Link href={`/noticia/${noticia.id}`} className="mt-4 text-puerto-verde font-medium hover:underline text-sm block">
                Leer noticia completa →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}