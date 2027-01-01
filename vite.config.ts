import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite: só o plugin do React, o resto é o padrão.
export default defineConfig({
  plugins: [react()],
  base: '/emj-hidraulica-pb/',
});
