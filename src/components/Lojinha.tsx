// Lojinha: vitrine e carriola (carrinho). O pagamento será feito aqui no site;
// a etapa do gateway entra depois que for definida com o Edson.
import { useState } from 'react';
import { produtos } from '../data/conteudo';
import { Icone } from './Icone';

/** Quantidade de cada produto, pelo id. */
export type Carriola = Record<string, number>;

const reais = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

type Props = { carriola: Carriola; aoMudar: (id: string, quantidade: number) => void };

export function Lojinha({ carriola, aoMudar }: Props) {
  const [aviso, setAviso] = useState(false);
  const itens = produtos.filter((p) => carriola[p.id] > 0);
  const total = itens.reduce((soma, p) => soma + p.preco * carriola[p.id], 0);

  return (
    <div className="loja">
      <ul className="vitrine">
        {produtos.map((p) => (
          <li key={p.id}>
            <Icone nome={p.icone} />
            <h3>{p.nome}</h3>
            <p className="preco">{reais(p.preco)}</p>
            <button
              type="button"
              className="botao claro"
              aria-label={`Pôr ${p.nome} na carriola`}
              onClick={() => aoMudar(p.id, (carriola[p.id] ?? 0) + 1)}
            >
              Pôr na carriola
            </button>
          </li>
        ))}
      </ul>

      <aside className="carriola" aria-label="Sua carriola">
        <h3>
          <Icone nome="carriola" /> Sua carriola
        </h3>
        {itens.length === 0 ? (
          <p>Ainda está vazia. Escolha um produto para começar.</p>
        ) : (
          <>
            <ul>
              {itens.map((p) => (
                <li key={p.id}>
                  <span>{p.nome}</span>
                  <span className="quantidade">
                    <button type="button" aria-label={`Tirar um: ${p.nome}`} onClick={() => aoMudar(p.id, carriola[p.id] - 1)}>
                      −
                    </button>
                    {carriola[p.id]}
                    <button type="button" aria-label={`Pôr mais um: ${p.nome}`} onClick={() => aoMudar(p.id, carriola[p.id] + 1)}>
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <p className="total">
              Total <strong>{reais(total)}</strong>
            </p>
            {/* TODO (passo futuro): abrir aqui o gateway de pagamento escolhido. */}
            <button type="button" className="botao" onClick={() => setAviso(true)}>
              Ir para o pagamento
            </button>
            {aviso && <p role="status">O pagamento no site entra aqui quando o gateway for definido.</p>}
          </>
        )}
        <p className="miudo">Produtos e preços de exemplo.</p>
      </aside>
    </div>
  );
}
