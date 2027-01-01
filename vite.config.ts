import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite.
export default defineConfig({
  // Caminhos relativos: o site carrega tanto em usuario.github.io/emj-hidraulica-pb/
  // quanto em um domínio próprio, sem precisar mudar nada aqui.
  base: './',
  plugins: [react()],
  base: '/emj-hidraulica-pb/',
});
