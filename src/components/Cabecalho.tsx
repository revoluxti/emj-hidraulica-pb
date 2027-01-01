// Cabeçalho fixo: fica sempre à vista e marca o item atual.
import { useEffect, useRef } from 'react';
import { secoes, type IdSecao } from '../data/conteudo';
import { Icone } from './Icone';
import patinho from '../assets/patinho.webp';

type Props = { ativa: IdSecao; itensNoCarrinho: number };

export function Cabecalho({ ativa, itensNoCarrinho }: Props) {
  const menu = useRef<HTMLElement>(null);

  // No celular o menu rola de lado; aqui o item atual é mantido à vista.
  useEffect(() => {
    const item = menu.current?.querySelector<HTMLElement>('[aria-current]');
    if (!menu.current || !item) return;
    menu.current.scrollTo({ left: item.offsetLeft - menu.current.clientWidth / 2 + item.offsetWidth / 2 });
  }, [ativa]);

  return (
    <header className="cabecalho">
      <a className="marca" href="#inicio">
        {/* alt vazio: o nome da empresa já está escrito ao lado */}
        <img src={patinho} alt="" width={42} height={62} />
        EMJ Hidráulica PB
      </a>
      <nav ref={menu} aria-label="Menu principal">
        {secoes.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={s.id === ativa ? 'true' : undefined}>
            {s.id === 'lojinha' && <Icone nome="carriola" />}
            {s.menu}
            {s.id === 'lojinha' && itensNoCarrinho > 0 && (
              <span className="contador" aria-label={`${itensNoCarrinho} na carriola`}>
                {itensNoCarrinho}
              </span>
            )}
          </a>
        ))}
      </nav>
    </header>
  );
}
