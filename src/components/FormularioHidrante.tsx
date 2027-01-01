// Formulário de cadastro com o corpo de um hidrante (o desenho está no CSS).
// As regras de validação ficam em src/util/validacao.ts.
import { useState, type FormEvent, type ReactNode } from 'react';
import { servicos } from '../data/conteudo';
import { formatarTelefone, limites, validarPedido, type Campo, type Erros } from '../util/validacao';
import { Icone } from './Icone';

export type TipoPedido = 'urgente' | 'orcamento';

type Props = { tipo: TipoPedido; aoMudarTipo: (tipo: TipoPedido) => void };

const nomesDosServicos = servicos.map((s) => s.nome);

export function FormularioHidrante({ tipo, aoMudarTipo }: Props) {
  const [erros, setErros] = useState<Erros>({});
  const [conferido, setConferido] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault(); // não recarrega a página
    const formulario = evento.currentTarget;
    const encontrados = validarPedido(new FormData(formulario), nomesDosServicos);
    setErros(encontrados);

    // Com erro: leva a pessoa direto ao primeiro campo que precisa de correção.
    const primeiro = Object.keys(encontrados)[0];
    if (primeiro) {
      setConferido(false);
      formulario.querySelector<HTMLElement>(`#${primeiro}`)?.focus();
      return;
    }

    // TODO (passo 3): enviar os dados para a planilha Google do Edson e avisar por e-mail.
    // Ao ligar: repetir a validação no servidor, limitar envios repetidos (spam),
    // nunca pôr senha ou chave neste código e liberar o endereço no CSP do vite.config.ts.
    // Até lá nada é enviado nem guardado.
    setConferido(true);
  }

  /** Ao mexer em um campo, o erro dele some e o aviso final é retirado. */
  function aoMexer(evento: FormEvent<HTMLFormElement>) {
    const nome = (evento.target as HTMLInputElement).name as Campo;
    setConferido(false);
    setErros((atuais) => ({ ...atuais, [nome]: undefined }));
  }

  /** Atributos que ligam o campo à sua mensagem de erro, também para leitores de tela. */
  const ligar = (campo: Campo) => ({
    id: campo,
    name: campo,
    'aria-invalid': erros[campo] ? true : undefined,
    'aria-describedby': erros[campo] ? `${campo}-erro` : undefined,
  });

  const mostrarErro = (campo: Campo): ReactNode =>
    erros[campo] && (
      <span className="erro" id={`${campo}-erro`}>
        {erros[campo]}
      </span>
    );

  return (
    <div className="hidrante">
      {/* Peças do hidrante, só visuais */}
      <div className="tampa" aria-hidden="true" />
      <div className="aro" aria-hidden="true" />

      {/* noValidate: usamos as nossas mensagens em português, não as do navegador */}
      <form className="corpo" noValidate onSubmit={enviar} onChange={aoMexer}>
        <fieldset className="tipo">
          <legend>O que você precisa?</legend>
          <label>
            <input
              id="tipo-urgente"
              type="radio"
              name="tipo"
              value="urgente"
              checked={tipo === 'urgente'}
              onChange={() => aoMudarTipo('urgente')}
            />
            <span>Reparo urgente</span>
          </label>
          <label>
            <input
              id="tipo-orcamento"
              type="radio"
              name="tipo"
              value="orcamento"
              checked={tipo === 'orcamento'}
              onChange={() => aoMudarTipo('orcamento')}
            />
            <span>Orçamento</span>
          </label>
        </fieldset>

        <div>
          <label htmlFor="nome">Nome</label>
          <input {...ligar('nome')} autoComplete="name" maxLength={limites.nome} required />
          {mostrarErro('nome')}
        </div>
        <div>
          <label htmlFor="whatsapp">WhatsApp</label>
          <input
            {...ligar('whatsapp')}
            type="tel"
            autoComplete="tel"
            placeholder="(46) 90000-0000"
            maxLength={limites.whatsapp}
            required
            // Ao sair do campo, o número ganha parênteses e traço.
            onBlur={(e) => (e.target.value = formatarTelefone(e.target.value))}
          />
          {mostrarErro('whatsapp')}
        </div>
        <div>
          <label htmlFor="email">E-mail (opcional)</label>
          <input {...ligar('email')} type="email" autoComplete="email" maxLength={limites.email} />
          {mostrarErro('email')}
        </div>
        <div>
          <label htmlFor="endereco">Bairro e rua</label>
          <input {...ligar('endereco')} autoComplete="street-address" maxLength={limites.endereco} required />
          {mostrarErro('endereco')}
        </div>
        <div className="largo">
          <label htmlFor="servico">Serviço</label>
          <select {...ligar('servico')} required defaultValue="">
            <option value="" disabled>
              Escolha um serviço
            </option>
            {nomesDosServicos.map((nome) => (
              <option key={nome}>{nome}</option>
            ))}
          </select>
          {mostrarErro('servico')}
        </div>
        <div className="largo">
          <label htmlFor="mensagem">{tipo === 'urgente' ? 'O que está acontecendo?' : 'O que você quer fazer?'}</label>
          <textarea {...ligar('mensagem')} rows={3} maxLength={limites.mensagem} required />
          {mostrarErro('mensagem')}
        </div>
        {/* LGPD: pedir o consentimento antes de guardar dados pessoais */}
        <div className="largo">
          <label className="aceite">
            <input {...ligar('aceite')} type="checkbox" required />
            <span>Autorizo a EMJ a usar estes dados para responder ao meu pedido.</span>
          </label>
          {mostrarErro('aceite')}
        </div>

        <button type="submit" className="botao largo">
          <Icone nome="torneira" />
          {tipo === 'urgente' ? 'Pedir reparo urgente' : 'Pedir orçamento'}
        </button>
        {/* Retirar este aviso quando o envio estiver funcionando */}
        <p className="largo miudo" role="status">
          {conferido
            ? 'Tudo certo com os dados. Como esta é uma versão de demonstração, nada foi enviado nem guardado.'
            : 'Versão de demonstração: o formulário ainda não envia pedidos.'}
        </p>
      </form>

      <div className="aro base" aria-hidden="true" />
    </div>
  );
}
