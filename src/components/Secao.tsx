// Seção da página: sem fundo próprio, para a logo fixa aparecer atrás do conteúdo.
import type { ReactNode } from 'react';
import type { IdSecao } from '../data/conteudo';
import { Icone, type NomeIcone } from './Icone';

type Props = {
  id: IdSecao;
  /** Lado em que está a imagem; os ícones de enfeite vão para o lado oposto. */
  imagem: 'esquerda' | 'direita';
  /** Ícones grandes e quase transparentes, só de enfeite. */
  enfeites: [NomeIcone, NomeIcone];
  /** A última seção é o rodapé, por isso a tag pode mudar. */
  como?: 'section' | 'footer';
  children: ReactNode;
};

export function Secao({ id, imagem, enfeites, como: Tag = 'section', children }: Props) {
  return (
    <Tag id={id} className={`secao imagem-${imagem}`} aria-labelledby={`${id}-titulo`}>
      <Icone nome={enfeites[0]} classe="enfeite um" />
      <Icone nome={enfeites[1]} classe="enfeite dois" />
      <div className="miolo">{children}</div>
    </Tag>
  );
}
