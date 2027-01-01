// Lojinha: vitrine e carriola (carrinho). O pagamento será feito aqui no site;
// a etapa do gateway entra depois que for definida com o Edson.
//
// SEGURANÇA: o total mostrado aqui é só informativo. Na hora de cobrar, o servidor deve
// recalcular tudo com os próprios preços, porque valores do navegador podem ser alterados.
import { useState } from 'react';
import { produtos } from '../data/conteudo';
import { Icone } from './Icone';

/** Quantidade de cada produto, pelo id. */
export type Carriola = Record<string, number>;

/** Máximo de cada produto por pedido. */
const MAXIMO = 20;

/**
 * Devolve a carriola com a nova quantidade. Ignora produto que não existe,
 * mantém o número inteiro entre 0 e o máximo e tira da lista o que chegar a zero.
 */
export function mudarQuantidade(carriola: Carriola, id: string, quantidade: number): Carriola {
  if (!produtos.some((p) => p.id === id) || !Number.isFinite(quantidade)) return carriola;
  const { [id]: _anterior, ...resto } = carriola;
  const nova = Math.min(MAXIMO, Math.max(0, Math.trunc(quantidade)));
  return nova === 0 ? resto : { ...resto, [id]: nova };
}

/** Escreve o valor em reais: 59.9 vira "R$ 59,90". */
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
              disabled={(carriola[p.id] ?? 0) >= MAXIMO}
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
                    <button
                      type="button"
                      aria-label={`Pôr mais um: ${p.nome}`}
                      disabled={carriola[p.id] >= MAXIMO}
                      onClick={() => aoMudar(p.id, carriola[p.id] + 1)}
                    >
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <p className="total">
              Total <strong>{reais(total)}</strong>
            </p>
            {/* TODO (passo futuro): abrir aqui a página do gateway escolhido. Os dados do cartão
                devem ser digitados só no gateway, nunca neste site. */}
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
