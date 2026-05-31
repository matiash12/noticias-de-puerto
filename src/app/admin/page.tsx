"use client";

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase'; // Ajusta los '../' si te marca error de ruta
import Link from 'next/link';

export default function PanelAdminCompleto() {
  // 🔐 CONTROL DE ACCESO (Cambia aquí tu contraseña secreta)
  const CONTRASEÑA_CORRECTA = "chompi0099"; 
  const [autenticado, setAutenticado] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorAuth, setErrorAuth] = useState('');

  // 🗂️ CONTROL DE PESTAÑAS ('nueva-noticia' | 'aviso-empleos' | 'gestionar')
  const [tab, setTab] = useState('nueva-noticia');

  // 📝 ESTADOS: NUEVA NOTICIA / EDICIÓN
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Puerto Montt');
  const [resumen, setResumen] = useState('');
  const [contenido, setContenido] = useState('');
  const [imagen, setImagen] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  
  // 💼 ESTADOS: AVISO EMPLEOS (Solo título e imagen)
  const [tituloTrabajo, setTituloTrabajo] = useState('');
  const [imagenTrabajo, setImagenTrabajo] = useState<File | null>(null);
  const [empleosLista, setEmpleosLista] = useState<any[]>([]); // <-- NUEVO: Estado para listar empleos

  // ⚙️ ESTADOS: GESTIÓN (EDITAR / ELIMINAR)
  const [noticiasLista, setNoticiasLista] = useState<any[]>([]);
  const [noticiaAEditar, setNoticiaAEditar] = useState<any | null>(null);

  // ESTADOS GENERALES
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // Cargar noticias para la pestaña de gestión
  const cargarNoticias = async () => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .order('fecha_publicacion', { ascending: false });
    if (!error && data) setNoticiasLista(data);
  };

  // <-- NUEVO: Función para cargar los empleos desde Supabase
  const cargarEmpleos = async () => {
    const { data, error } = await supabase
      .from('trabajos')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setEmpleosLista(data);
  };

  useEffect(() => {
    if (autenticado) {
      if (tab === 'gestionar') {
        cargarNoticias();
      }
      if (tab === 'aviso-empleos') {
        cargarEmpleos(); // <-- NUEVO: Cargar la lista al abrir la pestaña
      }
    }
  }, [autenticado, tab]);

  // Manejo de Inicio de Sesión
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === CONTRASEÑA_CORRECTA) {
      setAutenticado(true);
      setErrorAuth('');
    } else {
      setErrorAuth('❌ Contraseña incorrecta. Inténtalo de nuevo.');
    }
  };

  // Función genérica para subir archivos a Storage
  const subirArchivoStorage = async (file: File, prefix: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${prefix}-${Date.now()}.${fileExt}`;
    const { error } = await supabase.storage.from('multimedia').upload(fileName, file);
    if (error) throw error;
    const { data } = supabase.storage.from('multimedia').getPublicUrl(fileName);
    return data.publicUrl;
  };

  // ACCIÓN: GUARDAR O ACTUALIZAR NOTICIA
  const handleGuardarNoticia = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('Procesando noticia... ⏳');

    try {
      let urlImg = noticiaAEditar ? noticiaAEditar.imagen_url : null;
      let urlVid = noticiaAEditar ? noticiaAEditar.video_url : null;

      if (imagen) urlImg = await subirArchivoStorage(imagen, 'img');
      if (video) urlVid = await subirArchivoStorage(video, 'vid');

      if (noticiaAEditar) {
        // ACTUALIZAR
        const { error } = await supabase
          .from('noticias')
          .update({ titulo, categoria, resumen, contenido, imagen_url: urlImg, video_url: urlVid })
          .eq('id', noticiaAEditar.id);

        if (error) throw error;
        setMensaje('✅ Noticia actualizada con éxito.');
        setNoticiaAEditar(null);
        setTab('gestionar');
      } else {
        // CREAR NUEVA
        const { error } = await supabase
          .from('noticias')
          .insert([{ titulo, categoria, resumen, contenido, imagen_url: urlImg, video_url: urlVid }]);

        if (error) throw error;
        setMensaje('✅ ¡Noticia publicada con éxito!');
      }

      // Resetear campos noticia
      setTitulo(''); setResumen(''); setContenido(''); setImagen(null); setVideo(null);
    } catch (err: any) {
      console.error(err);
      setMensaje(`❌ Error: ${err.message || 'No se pudo guardar la noticia'}`);
    } finally {
      setCargando(false);
    }
  };

  // ACCIÓN: ELIMINAR NOTICIA
  const handleEliminarNoticia = async (id: number) => {
    if (!confirm('¿Estás completamente seguro de eliminar esta noticia? No se podrá recuperar.')) return;
    
    try {
      const { error } = await supabase.from('noticias').delete().eq('id', id);
      if (error) throw error;
      setMensaje('🗑️ Noticia eliminada correctamente.');
      cargarNoticias();
    } catch (err) {
      console.error(err);
      setMensaje('❌ Error al intentar eliminar la noticia.');
    }
  };

  // ACCIÓN: CARGAR NOTICIA EN MODO EDICIÓN
  const activarEdicion = (noticia: any) => {
    setNoticiaAEditar(noticia);
    setTitulo(noticia.titulo);
    setCategoria(noticia.categoria);
    setResumen(noticia.resumen || '');
    setContenido(noticia.contenido);
    setTab('nueva-noticia'); // Reutiliza el formulario de creación
  };

  // ACCIÓN: GUARDAR EMPLEO (Solo Título e Imagen)
  const handleGuardarEmpleo = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('Subiendo aviso de empleo... ⏳');

    try {
      let urlImgJob = null;
      
      if (imagenTrabajo) {
        // 1. Intentamos subir la imagen al Storage
        const fileExt = imagenTrabajo.name.split('.').pop();
        const fileName = `job-${Date.now()}.${fileExt}`;
        const { error: errorStorage } = await supabase.storage.from('multimedia').upload(fileName, imagenTrabajo);
        
        // Si falla el Storage, extraemos el mensaje real
        if (errorStorage) throw new Error("Error al subir foto: " + errorStorage.message);

        const { data } = supabase.storage.from('multimedia').getPublicUrl(fileName);
        urlImgJob = data.publicUrl;
      } else {
        throw new Error('Debes seleccionar una imagen para el aviso de empleo.');
      }

      // 2. Intentamos guardar los datos en la tabla 'trabajos'
      const { error: errorBD } = await supabase
        .from('trabajos')
        .insert([{ titulo: tituloTrabajo, imagen_url: urlImgJob }]);

      // Si falla la Base de Datos, extraemos el mensaje real
      if (errorBD) throw new Error("Error en Base de Datos: " + errorBD.message);

      setMensaje('✅ ¡Aviso de empleo publicado con éxito!');
      setTituloTrabajo('');
      setImagenTrabajo(null);
      
      const input = document.getElementById('empleoImgInput') as HTMLInputElement;
      if (input) input.value = '';

      cargarEmpleos(); // <-- NUEVO: Recarga la lista de empleos automáticamente tras guardar

    } catch (err: any) {
      console.error("Error capturado:", err);
      // Ahora sí mostraremos el texto exacto del error en pantalla
      setMensaje(`❌ ${err.message || 'Error desconocido'}`);
    } finally {
      setCargando(false);
    }
  };

  // <-- NUEVO: Acción para eliminar un aviso de empleo
  const handleEliminarEmpleo = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este aviso de empleo?')) return;
    try {
      const { error } = await supabase.from('trabajos').delete().eq('id', id);
      if (error) throw error;
      setMensaje('🗑️ Aviso de empleo eliminado correctamente.');
      cargarEmpleos(); // Recarga la lista para reflejar el cambio
    } catch (err: any) {
      console.error(err);
      setMensaje('❌ Error al intentar eliminar el aviso de empleo.');
    }
  };


  // --- RENDERS ---

  // 1. SI NO ESTÁ AUTENTICADO: Muestra bloqueo de contraseña
  if (!autenticado) {
    return (
      <main className="max-w-md mx-auto px-4 py-24 min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center w-full">
          <span className="text-5xl">🔒</span>
          <h1 className="text-2xl font-extrabold mt-3 mb-2 text-gray-900">Acceso Restringido</h1>
          <p className="text-sm text-gray-500 mb-6">Ingresa la clave maestra del portal</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              required
              type="password" 
              placeholder="Clave de acceso" 
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full p-3 border rounded-xl bg-gray-50 text-center text-lg font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-puerto-azul"
            />
            <button type="submit" className="w-full bg-puerto-azul hover:bg-blue-900 text-white py-3 rounded-xl font-bold transition-all shadow-md">
              Entrar al Panel
            </button>
          </form>
          {errorAuth && <p className="text-red-600 text-sm font-semibold mt-4">{errorAuth}</p>}
        </div>
      </main>
    );
  }

  // 2. SI ESTÁ AUTENTICADO: Muestra el Dashboard Completo
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <Link href="/" className="text-puerto-azul hover:underline font-medium">← Volver al Diario</Link>
        <button onClick={() => setAutenticado(false)} className="text-xs font-bold text-red-500 hover:underline">Cerrar Sesión 🔓</button>
      </div>

      {/* MENÚ DE PESTAÑAS (TABS) */}
      <div className="flex gap-2 border-b border-gray-200 pb-3 mb-8 overflow-x-auto">
        <button 
          onClick={() => { setTab('nueva-noticia'); setNoticiaAEditar(null); }}
          className={`px-4 py-2.5 font-bold rounded-xl text-sm transition-all whitespace-nowrap ${tab === 'nueva-noticia' && !noticiaAEditar ? 'bg-puerto-azul text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          📰 Nueva Noticia
        </button>
        <button 
          onClick={() => setTab('aviso-empleos')}
          className={`px-4 py-2.5 font-bold rounded-xl text-sm transition-all whitespace-nowrap ${tab === 'aviso-empleos' ? 'bg-puerto-azul text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          💼 Aviso Empleos
        </button>
        <button 
          onClick={() => setTab('gestionar')}
          className={`px-4 py-2.5 font-bold rounded-xl text-sm transition-all whitespace-nowrap ${tab === 'gestionar' || noticiaAEditar ? 'bg-puerto-azul text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          ⚙️ Gestionar Noticias ({noticiasLista.length})
        </button>
      </div>

      {/* ALERTAS Y MENSAJES */}
      {mensaje && (
        <div className={`mb-6 p-4 rounded-xl font-semibold text-center text-sm ${mensaje.includes('✅') || mensaje.includes('🗑️') ? 'bg-green-50 text-green-800 border border-green-200' : mensaje.includes('⏳') ? 'bg-blue-50 text-blue-800 border border-blue-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {mensaje}
        </div>
      )}

      {/* CONTENIDO DE CADA PESTAÑA */}
      
      {/* PESTAÑA 1: FORMULARIO NOTICIA (CREACIÓN / EDICIÓN) */}
      {tab === 'nueva-noticia' && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            {noticiaAEditar ? `✏️ Editando Noticia: "${noticiaAEditar.titulo}"` : '✍️ Publicar Nueva Noticia'}
          </h2>
          
          <form onSubmit={handleGuardarNoticia} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título de la Noticia</label>
              <input required type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-puerto-azul" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Categoría</label>
                <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-puerto-azul">
                  <option value="Puerto Montt">Puerto Montt</option>
                  <option value="Nacional">Nacional</option>
                  <option value="Deportes">Deportes</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Resumen Corto (Opcional)</label>
              <textarea value={resumen} onChange={(e) => setResumen(e.target.value)} rows={2} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-puerto-azul" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Cuerpo Completo de la Noticia</label>
              <textarea required value={contenido} onChange={(e) => setContenido(e.target.value)} rows={7} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-puerto-azul" />
            </div>

            <div className="border-t border-gray-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Cambiar/Subir Foto (Opcional)</label>
                <input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files ? e.target.files[0] : null)} className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-puerto-azul hover:file:bg-blue-100" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Cambiar/Subir Video MP4 (Opcional)</label>
                <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files ? e.target.files[0] : null)} className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200" />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" disabled={cargando} className={`flex-1 py-3.5 rounded-xl font-bold text-white transition shadow-md ${cargando ? 'bg-gray-400' : 'bg-puerto-azul hover:bg-blue-950'}`}>
                {noticiaAEditar ? '💾 Guardar Cambios' : '🚀 Publicar Noticia'}
              </button>
              {noticiaAEditar && (
                <button type="button" onClick={() => { setNoticiaAEditar(null); setTitulo(''); setContenido(''); setResumen(''); setTab('gestionar'); }} className="px-5 bg-gray-200 hover:bg-gray-300 font-bold rounded-xl text-gray-700 transition">
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* PESTAÑA 2: FORMULARIO AVISO EMPLEOS (SOLO TÍTULO E IMAGEN + LISTADO ELIMINAR) */}
      {tab === 'aviso-empleos' && (
        <div className="space-y-8">
          {/* Formulario */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">💼 Publicar Aviso de Empleo</h2>
            <p className="text-sm text-gray-500 mb-6">Sube las ofertas laborales. Solo requiere el título de referencia y el afiche/imagen.</p>

            <form onSubmit={handleGuardarEmpleo} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título del Empleo / Empresa</label>
                <input required type="text" value={tituloTrabajo} onChange={(e) => setTituloTrabajo(e.target.value)} placeholder="Ej: Se necesita Guardia de Seguridad - Empresa XYZ" className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-puerto-azul" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Seleccionar Archivo de Imagen</label>
                <input id="empleoImgInput" required type="file" accept="image/*" onChange={(e) => setImagenTrabajo(e.target.files ? e.target.files[0] : null)} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-puerto-azul hover:file:bg-blue-100" />
              </div>

              <button type="submit" disabled={cargando} className={`w-full py-3.5 rounded-xl font-bold text-white transition shadow-md ${cargando ? 'bg-gray-400' : 'bg-puerto-azul hover:bg-blue-950'}`}>
                {cargando ? 'Subiendo aviso...' : '🚀 Publicar Aviso de Trabajo'}
              </button>
            </form>
          </div>

          {/* <-- NUEVO: Listado de gestión para eliminar los avisos guardados */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-extrabold text-gray-900 mb-4">⚙️ Avisos de Empleos Activos ({empleosLista.length})</h2>
            
            {empleosLista.length === 0 ? (
              <p className="text-gray-500 text-sm">No hay avisos de empleo publicados en este momento.</p>
            ) : (
              <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto pr-2">
                {empleosLista.map((empleo) => (
                  <div key={empleo.id} className="py-3 flex justify-between items-center gap-4">
                    <div className="flex-1">
                      <h4 className="text-md font-bold text-gray-800 line-clamp-1">{empleo.titulo}</h4>
                      <p className="text-xs text-gray-400">Publicado el: {new Date(empleo.created_at).toLocaleDateString()}</p>
                    </div>
                    
                    <button 
                      onClick={() => handleEliminarEmpleo(empleo.id)} 
                      className="px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-xl text-xs font-bold transition"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PESTAÑA 3: PANEL DE GESTIÓN (LISTADO EDITAR / ELIMINAR NOTICIAS) */}
      {tab === 'gestionar' && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">⚙️ Control de Noticias Publicadas</h2>
          
          {noticiasLista.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No hay noticias registradas para editar.</p>
          ) : (
            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto pr-2">
              {noticiasLista.map((item) => (
                <div key={item.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">{item.categoria}</span>
                    <h4 className="text-lg font-bold text-gray-800 mt-1 line-clamp-1">{item.titulo}</h4>
                    <p className="text-xs text-gray-400">{new Date(item.fecha_publicacion).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button onClick={() => activarEdicion(item)} className="flex-1 sm:flex-none px-4 py-2 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-xl text-sm font-bold transition">
                      ✏️ Editar
                    </button>
                    <button onClick={() => handleEliminarNoticia(item.id)} className="flex-1 sm:flex-none px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-xl text-sm font-bold transition">
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}