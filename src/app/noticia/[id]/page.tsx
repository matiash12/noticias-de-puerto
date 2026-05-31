import { supabase } from '../../../lib/supabase';
import Link from 'next/link';

// Función para detectar si es un link de YouTube y formatearlo
function getYoutubeEmbedUrl(url: string) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
}

// Función para saber si es un video de YouTube o un archivo directo (MP4, etc.)
function esYoutubeUrl(url: string) {
  return url.includes('youtube.com') || url.includes('youtu.be');
}

export default async function NoticiaCompleta({ params }: { params: { id: string } }) {
  const { id } = await params;
  const { data: noticia } = await supabase.from('noticias').select('*').eq('id', id).single();

  if (!noticia) return <div className="p-10 text-center text-gray-800">Noticia no encontrada.</div>;

  const esYoutube = noticia.video_url ? esYoutubeUrl(noticia.video_url) : false;
  const videoEmbedUrl = esYoutube ? getYoutubeEmbedUrl(noticia.video_url) : null;

  return (
    <main className="max-w-4xl mx-auto px-4 py-10 min-h-screen">
      <Link href="/" className="text-puerto-azul font-medium mb-6 inline-block hover:underline">← Volver al Inicio</Link>
      
      <article className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
        <span className="bg-puerto-azul text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{noticia.categoria}</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-4 mb-6">{noticia.titulo}</h1>
        
        {noticia.imagen_url && (
          <img src={noticia.imagen_url} alt={noticia.titulo} className="w-full max-h-[500px] object-cover rounded-xl mb-6"/>
        )}

        {/* 🎥 REPRODUCTOR INTELIGENTE DE VIDEO */}
        {noticia.video_url && (
          <div className="mb-6">
            {esYoutube && videoEmbedUrl ? (
              /* Si es YouTube, usamos Iframe */
              <div className="relative w-full overflow-hidden pt-[56.25%] rounded-xl shadow-md">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={videoEmbedUrl} 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              /* Si es un link de video normal (MP4, WebM, etc.), usamos el reproductor nativo */
              <video 
                controls 
                className="w-full rounded-xl shadow-md max-h-[450px] bg-black"
              >
                <source src={noticia.video_url} />
                Tu navegador no soporta la reproducción de este video.
              </video>
            )}
          </div>
        )}

        {noticia.resumen && <p className="text-xl text-gray-600 font-medium mb-8 border-l-4 border-puerto-verde pl-4 italic">{noticia.resumen}</p>}
        <div className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">{noticia.contenido}</div>
      </article>
    </main>
  );
}