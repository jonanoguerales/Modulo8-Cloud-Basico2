import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Configuración de Vite para desarrollo y producción.
 *
 * - base: './' genera rutas relativas en el build (./assets/...) necesarias
 *   para GitHub Pages, que sirve la app bajo un subpath del repositorio.
 * - No se usa proxy: las peticiones van directamente a la API pública de Rick and Morty.
 */
export default defineConfig({
  base: './',
  plugins: [react()],
});
