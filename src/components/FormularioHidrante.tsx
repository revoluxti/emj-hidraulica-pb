// Formulário de cadastro com o corpo de um hidrante (o desenho está no CSS).
import { useState, type FormEvent } from 'react';
import { servicos } from '../data/conteudo';
import { Icone } from './Icone';

export type TipoPedido = 'urgente' | 'orcamento';

type Props = { tipo: TipoPedido; aoMudarTipo: (tipo: TipoPedido) => void };

export function FormularioHidrante({ tipo, aoMudarTipo }: Props) {
  const [conferido, setConferido] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    // TODO (passo 3): enviar os dados para a planilha Google do Edson e avisar por e-mail.
    // Neste esboço nada é enviado nem guardado.
    setConferido(true);
  }

  return (
    <div className="hidrante">
      {/* Peças do hidrante, só visuais */}
      <div className="tampa" aria-hidden="true" />
      <div className="aro" aria-hidden="true" />

      <form className="corpo" onSubmit={enviar} onChange={() => setConferido(false)}>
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

        <label>
          Nome
          <input id="nome" name="nome" autoComplete="name" required />
        </label>
        <label>
          WhatsApp
          <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="(46) 90000-0000" required />
        </label>
        <label>
          E-mail (opcional)
          <input id="email" name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Bairro e rua
          <input id="endereco" name="endereco" autoComplete="street-address" required />
        </label>
        <label className="largo">
          Serviço
          <select id="servico" name="servico" required defaultValue="">
            <option value="" disabled>
              Escolha um serviço
            </option>
            {servicos.map((s) => (
              <option key={s.nome}>{s.nome}</option>
            ))}
          </select>
        </label>
        <label className="largo">
          {tipo === 'urgente' ? 'O que está acontecendo?' : 'O que você quer fazer?'}
          <textarea id="mensagem" name="mensagem" rows={3} required />
        </label>
        {/* LGPD: pedir o consentimento antes de guardar dados pessoais */}
        <label className="largo aceite">
          <input id="aceite" name="aceite" type="checkbox" required />
          <span>Autorizo a EMJ a usar estes dados para responder ao meu pedido.</span>
        </label>

        <button className="botao largo">
          <Icone nome="torneira" />
          {tipo === 'urgente' ? 'Pedir reparo urgente' : 'Pedir orçamento'}
        </button>
        {conferido && (
          <p className="largo" role="status">
            Tudo preenchido. Este é o esboço, então nada foi enviado ainda.
          </p>
        )}
      </form>

      <div className="aro base" aria-hidden="true" />
    </div>
  );
}
