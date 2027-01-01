// Todo o conteúdo editável do site fica aqui.
// Para trocar um texto, um preço ou um contato, não é preciso mexer nos componentes.
import type { NomeIcone } from '../components/Icone';

/** Seções na ordem da página. A mesma lista monta o menu. */
export const secoes = [
  { id: 'inicio', menu: 'Início' },
  { id: 'servicos', menu: 'Serviços' },
  { id: 'plantao', menu: 'Plantão 24h' },
  { id: 'lojinha', menu: 'Lojinha' },
  { id: 'cadastro', menu: 'Cadastro' },
  { id: 'contato', menu: 'Contato' },
] as const satisfies readonly { id: string; menu: string }[];

export type IdSecao = (typeof secoes)[number]['id'];

export const servicos: { icone: NomeIcone; nome: string; texto: string }[] = [
  { icone: 'chave', nome: 'Reparos hidráulicos', texto: 'Vazamentos, torneiras, registros e encanamentos.' },
  { icone: 'caixa', nome: "Limpeza de caixa d'água", texto: 'Com laudo técnico para a vigilância sanitária.' },
  { icone: 'gordura', nome: 'Limpeza de caixa de gordura', texto: 'Retirada de resíduos, sem entupimento nem mau cheiro.' },
  { icone: 'solar', nome: 'Limpeza de placas solares', texto: 'Mais eficiência e durabilidade para o sistema.' },
  { icone: 'gas', nome: 'Tubulação de gás', texto: 'Instalação e manutenção dentro das normas.' },
  { icone: 'raio', nome: 'Elétrica básica', texto: 'Reparos, instalações e manutenções em geral.' },
];

/** O que o cliente pode fazer enquanto espera o atendimento de urgência. */
export const primeirosPassos = [
  { icone: 'torneira', nome: 'Feche o registro geral', texto: 'Ele costuma ficar perto do hidrômetro.' },
  { icone: 'raio', nome: 'Afaste a água da energia', texto: 'Se for seguro chegar até ele, desligue o disjuntor da área molhada.' },
  { icone: 'chave', nome: 'Peça o reparo urgente', texto: 'Diga o bairro e o que está acontecendo.' },
] as const satisfies readonly { icone: NomeIcone; nome: string; texto: string }[];

/** Produtos e preços de EXEMPLO. Trocar pelos reais antes de publicar. */
export const produtos: { id: string; icone: NomeIcone; nome: string; preco: number }[] = [
  { id: 'torneira', icone: 'torneira', nome: 'Torneira de parede', preco: 59.9 },
  { id: 'chave', icone: 'chave', nome: 'Chave inglesa', preco: 48.5 },
  { id: 'extintor', icone: 'extintor', nome: 'Extintor ABC 4 kg', preco: 189 },
  { id: 'fita', icone: 'fita', nome: 'Fita de isolamento', preco: 12.9 },
];

/** Contatos. `null` significa que ainda falta confirmar com o Edson. */
export const contato = {
  endereco: 'Centro, sem número, Pato Branco, PR',
  instagram: { texto: '@emjhidraulicapb2024', link: 'https://www.instagram.com/emjhidraulicapb2024' },
  whatsapp: null as null | { texto: string; link: string },
  gmail: null as null | { texto: string; link: string },
};
