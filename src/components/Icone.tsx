// Ícones do ramo desenhados em SVG, todos com o mesmo traço.
// A cor vem do texto em volta (currentColor), então combinam com qualquer seção.
import type { ReactNode } from 'react';

const desenhos = {
  // Chave inglesa
  chave: (
    <path d="M30 7a10 10 0 0 0-12.5 13L6.5 31a4.6 4.6 0 0 0 6.5 6.500l11-11A10 10 0 0 0 37 14l-6 6-5.5-1.500L24 13z" />
  ),
  // Torneira com gota
  torneira: (
    <>
      <path d="M12 6h14M19 6v7M13 13h12v5h4a9 9 0 0 1 9 9v2h-8v-1a2 2 0 0 0-2-2H13z" />
      <path d="M13 16H6v8h7M34 33c-2 2.6-3 4-3 5.300a3 3 0 0 0 6 0c0-1.3-1-2.7-3-5.300z" />
    </>
  ),
  // Hidrante
  hidrante: (
    <>
      <path d="M14 15a8 8 0 0 1 16 0M22 7V4M11 15h22v4H11zM14 19v17M30 19v17M10 36h24v4H10z" />
      <circle cx="22" cy="26" r="4" />
      <path d="M14 23H9v6h5M30 23h5v6h-5" />
    </>
  ),
  // Extintor
  extintor: (
    <>
      <path d="M14 19a7 7 0 0 1 14 0v19a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2zM14 24h14M14 32h14M21 12V8M17 8h8l6-3" />
      <path d="M17 8c-7 0-9 5-9 11v6" />
    </>
  ),
  // Carrinho de mão (carriola) da lojinha
  carriola: (
    <>
      <path d="M11 10h29l-8 14H17zM2 17l15 7 17 9M17 24l-3 14" />
      <circle cx="34" cy="34" r="6" />
    </>
  ),
  // Caixa d'água
  caixa: (
    <>
      <path d="M7 13h30l-3 25H10zM5 13c0-3 4-4 8-4h18c4 0 8 1 8 4M18 9V6h8v3" />
      <path d="M22 19c-3 4-4 5.5-4 7.500a4 4 0 0 0 8 0c0-2-1-3.5-4-7.500z" />
    </>
  ),
  // Caixa de gordura
  gordura: <path d="M7 20h22v17H7zM29 20l8-6v17l-8 6M5 14l9-7h23l-8 7zM12 27h12" />,
  // Placa solar
  solar: <path d="M11 17h22l6 19H5zM8 26h28M18 17l-2 19M26 17l2 19M22 4v5M10 7l3 4M34 7l-3 4" />,
  // Tubulação de gás
  gas: (
    <>
      <path d="M5 13h12v9H5zM27 13h12v9H27zM17 14h10v7H17zM22 14V7M16 7h12" />
      <path d="M22 26c-4 4-5 6-5 8.500a5 5 0 0 0 10 0c0-2.5-1-4.5-5-8.500z" />
    </>
  ),
  // Elétrica
  raio: <path d="M25 4 10 25h10l-3 15 17-22H23z" />,
  // Rolo de fita
  fita: (
    <>
      <circle cx="20" cy="21" r="14" />
      <circle cx="20" cy="21" r="6.5" />
      <path d="M20 35h19v-5h-9" />
    </>
  ),
  // Ponto no mapa
  local: (
    <>
      <path d="M22 40C14 30 10 24 10 17a12 12 0 0 1 24 0c0 7-4 13-12 23z" />
      <circle cx="22" cy="17" r="4.5" />
    </>
  ),
  instagram: (
    <>
      <rect x="7" y="7" width="30" height="30" rx="8" />
      <circle cx="22" cy="22" r="7" />
      <path d="M31 13h.1" />
    </>
  ),
  whatsapp: (
    <path d="M6 38l2.5-8A16 16 0 1 1 14 35.600zM16 15c-1 6 7 14 13 13l1-4-4-2-2 2c-2-1-4-3-4.5-4.500l2-2-2-4z" />
  ),
  email: <path d="M5 10h34v24H5zM5 11l17 14 17-14" />,
} satisfies Record<string, ReactNode>;

export type NomeIcone = keyof typeof desenhos;

export function Icone({ nome, classe = '' }: { nome: NomeIcone; classe?: string }) {
  // aria-hidden: o ícone é enfeite, o texto ao lado já diz o que é.
  return (
    <svg className={`icone ${classe}`} viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      {desenhos[nome]}
    </svg>
  );
}
