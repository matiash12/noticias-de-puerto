"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <>
      <nav className="bg-puerto-azul text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* LADO IZQUIERDO: Botón 3 rayas + Logo + Nombre */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setMenuAbierto(true)}
                className="text-white hover:text-puerto-verde transition-colors focus:outline-none"
                title="Abrir menú de opciones"
              >
                {/* Ícono de 3 líneas */}
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                {/* Aquí va tu logo. Asegúrate de que logo.jpeg esté en la carpeta public */}
                <img src="/logo.jpeg" alt="Logo Noticias de Puerto" className="h-10 w-auto rounded" />
                <span className="text-xl font-extrabold tracking-tight hidden sm:block">
                  Noticias De Puerto
                </span>
              </Link>
            </div>

            {/* LADO DERECHO: Categorías de noticias fijas (Para PC) */}
            <div className="hidden md:flex items-center space-x-2">
              <Link href="/categoria/Puerto Montt" className="hover:bg-blue-800 px-3 py-2 rounded-md font-medium text-sm">Puerto Montt</Link>
              <Link href="/categoria/Nacional" className="hover:bg-blue-800 px-3 py-2 rounded-md font-medium text-sm">Nacional</Link>
              <Link href="/categoria/Deportes" className="hover:bg-blue-800 px-3 py-2 rounded-md font-medium text-sm">Deportes</Link>
            </div>

          </div>
        </div>
      </nav>

      {/* 💻 MENÚ LATERAL IZQUIERDO DESLIZABLE (SIDEBAR DRAWER) */}
      {menuAbierto && (
        <div className="fixed inset-0 z-50 flex">
          {/* Área invisible para poder hacer clic fuera y cerrar el menú, sin oscurecer tu página */}
            <div 
            className="fixed inset-0 z-40"
            onClick={() => setMenuAbierto(false)}
            ></div>

          {/* El contenedor del menú */}
          <div className="relative flex flex-col w-full max-w-xs bg-blue-950 text-white h-full p-6 shadow-2xl z-50 animate-fade-in-left">
            
            {/* Botón Cerrar menú */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-bold text-puerto-verde">Menú del Portal</h2>
              <button 
                onClick={() => setMenuAbierto(false)}
                className="text-gray-400 hover:text-white focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Enlaces del Menú Lateral */}
            <div className="flex flex-col gap-4 text-lg font-medium">
              <Link onClick={() => setMenuAbierto(false)} href="/" className="hover:text-puerto-verde py-2 border-b border-blue-900">🏠 Inicio</Link>
              <Link onClick={() => setMenuAbierto(false)} href="/trabajos" className="hover:text-puerto-verde py-2 border-b border-blue-900">💼 Ofertas de Trabajo</Link>
              <Link onClick={() => setMenuAbierto(false)} href="/nosotros" className="hover:text-puerto-verde py-2 border-b border-blue-900">👥 Quiénes Somos</Link>
              <Link onClick={() => setMenuAbierto(false)} href="/contacto" className="hover:text-puerto-verde py-2 border-b border-blue-900">✉️ Contacto</Link>
            </div>

            {/* Categorías repetidas aquí adentro para versión celular */}
            <div className="md:hidden flex flex-col gap-3 mt-8 pt-6 border-t border-blue-800">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Categorías de Noticias</p>
              <Link onClick={() => setMenuAbierto(false)} href="/categoria/Puerto Montt" className="text-base hover:text-puerto-verde">Puerto Montt</Link>
              <Link onClick={() => setMenuAbierto(false)} href="/categoria/Nacional" className="text-base hover:text-puerto-verde">Nacional</Link>
              <Link onClick={() => setMenuAbierto(false)} href="/categoria/Deportes" className="text-base hover:text-puerto-verde">Deportes</Link>
            </div>

            <div className="mt-auto text-xs text-gray-400 text-center">
              © 2026 Noticias De Puerto 
            </div>
          </div>
        </div>
      )}
    </>
  );
}