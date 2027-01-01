// Ponto de entrada: monta o React dentro da <div id="root"> do index.html.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fonte Outfit servida pelo próprio site: nenhum dado do visitante vai para terceiros.
import '@fontsource-variable/outfit';
import { App } from './App';
import './estilos.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
