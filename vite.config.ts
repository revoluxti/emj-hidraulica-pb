import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Política de segurança (CSP): lista o que a página pode carregar. O que não estiver aqui o
// navegador bloqueia, então um código injetado por terceiros não roda nem envia dados para fora.
// Ao ligar o formulário ou o pagamento, acrescentar o endereço do serviço em connect-src.
const politica = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

/** Põe a política no index.html só na versão final, porque o "npm run dev" usa scripts próprios. */
const seguranca: Plugin = {
  name: 'politica-de-seguranca',
  apply: 'build',
  transformIndexHtml(html) {
    const marca = '<!-- POLITICA-DE-SEGURANCA -->';
    // Sem a marca o site iria ao ar desprotegido, então é melhor parar a publicação.
    if (!html.includes(marca)) throw new Error(`Falta ${marca} no index.html`);
    return html.replace(marca, `<meta http-equiv="Content-Security-Policy" content="${politica}" />`);
  },
};

// Configuração do Vite.
export default defineConfig({
  // Caminhos relativos: o site carrega tanto em usuario.github.io/emj-hidraulica-pb/
  // quanto em um domínio próprio, sem precisar mudar nada aqui.
  base: './',
  plugins: [react(), seguranca],
});
