// Regras do formulário de cadastro, separadas da tela para ficarem fáceis de ler e de mudar.
//
// IMPORTANTE: validar no navegador ajuda quem preenche, mas não protege o servidor, porque
// qualquer pessoa consegue pular esta etapa. Quando o formulário for ligado ao Google,
// as mesmas regras precisam ser repetidas do lado que recebe os dados.

/** Tamanho máximo de cada campo de texto. Evita envios gigantes. */
export const limites = { nome: 80, whatsapp: 20, email: 120, endereco: 160, mensagem: 1000 } as const;

export type Campo = 'nome' | 'whatsapp' | 'email' | 'endereco' | 'servico' | 'mensagem' | 'aceite';

/** Mensagem de erro de cada campo. Campo ausente quer dizer que está certo. */
export type Erros = Partial<Record<Campo, string>>;

/** Tira espaços sobrando e caracteres de controle invisíveis (mantém a quebra de linha). */
export function limpar(valor: FormDataEntryValue | null): string {
  return String(valor ?? '')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim();
}

/** Deixa só os números do telefone e remove o 55 do Brasil, se a pessoa tiver digitado. */
export function numerosDoTelefone(valor: string): string {
  const numeros = valor.replace(/\D/g, '');
  return numeros.length > 11 && numeros.startsWith('55') ? numeros.slice(2) : numeros;
}

/** Aceita DDD + celular (9 dígitos, começa com 9) ou DDD + fixo (8 dígitos, começa de 2 a 5). */
export function telefoneValido(valor: string): boolean {
  return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(numerosDoTelefone(valor));
}

/** Mostra o telefone no formato (46) 99999-9999. Se estiver incompleto, devolve como veio. */
export function formatarTelefone(valor: string): string {
  const partes = /^(\d{2})(\d{4,5})(\d{4})$/.exec(numerosDoTelefone(valor));
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : valor;
}

/** Confere todos os campos e devolve os erros na ordem em que aparecem na tela. */
export function validarPedido(dados: FormData, servicosAceitos: string[]): Erros {
  const erros: Erros = {};
  const nome = limpar(dados.get('nome'));
  const email = limpar(dados.get('email'));

  // \p{L} é "qualquer letra", incluindo as acentuadas.
  if (!/\p{L}.*\p{L}/u.test(nome) || nome.length > limites.nome) erros.nome = 'Escreva seu nome.';
  if (!telefoneValido(limpar(dados.get('whatsapp')))) {
    erros.whatsapp = 'Confira o número com DDD, como (46) 99999-9999.';
  }
  // O e-mail é opcional: só é conferido quando preenchido.
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > limites.email)) {
    erros.email = 'Confira o e-mail, como nome@exemplo.com.';
  }
  const endereco = limpar(dados.get('endereco'));
  if (endereco.length < 5 || endereco.length > limites.endereco) erros.endereco = 'Informe o bairro e a rua.';
  // Só vale um serviço da nossa lista, mesmo que alguém altere a página.
  if (!servicosAceitos.includes(limpar(dados.get('servico')))) erros.servico = 'Escolha um serviço.';
  const mensagem = limpar(dados.get('mensagem'));
  if (mensagem.length < 10 || mensagem.length > limites.mensagem) {
    erros.mensagem = 'Conte um pouco mais, com pelo menos 10 letras.';
  }
  if (dados.get('aceite') === null) erros.aceite = 'Marque a autorização para continuar.';

  return erros;
}
