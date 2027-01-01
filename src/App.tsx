// Página única: logo fixa ao fundo e seis seções sem fundo, cujo conteúdo rola por cima dela.
import { useEffect, useState } from 'react';
import { Cabecalho } from './components/Cabecalho';
import { Secao } from './components/Secao';
import { FormularioHidrante, type TipoPedido } from './components/FormularioHidrante';
import { Icone } from './components/Icone';
import { ImagemFita } from './components/ImagemFita';
import { Lojinha, mudarQuantidade, type Carriola } from './components/Lojinha';
import { contato, primeirosPassos, secoes, servicos, type IdSecao } from './data/conteudo';

// Imagens provisórias, recortadas dos materiais que o Edson já usa.
import logo from './assets/logo.webp';
import fotoTorneira from './assets/torneira.webp';
import fotoCaixa from './assets/caixa-dagua.webp';
import fotoGota from './assets/gota.webp';
import fotoGas from './assets/gas.webp';
import fotoEletrica from './assets/eletrica.webp';
import fotoSolar from './assets/solar.webp';

/** Descobre qual seção está passando logo abaixo do cabeçalho. */
function useSecaoAtiva(): IdSecao {
  const [ativa, setAtiva] = useState<IdSecao>('inicio');

  useEffect(() => {
    // A faixa observada é uma linha fina a 35% da altura da tela.
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((e) => e.isIntersecting);
        if (visivel) setAtiva(visivel.target.id as IdSecao);
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );
    secoes.forEach((s) => observador.observe(document.getElementById(s.id)!));
    return () => observador.disconnect();
  }, []);

  return ativa;
}

export function App() {
  const ativa = useSecaoAtiva();
  // O tipo do pedido fica aqui porque os botões do Início e do Plantão também o escolhem.
  const [tipo, setTipo] = useState<TipoPedido>('urgente');
  // A carriola começa vazia e vive só na memória: nada é salvo no navegador.
  const [carriola, setCarriola] = useState<Carriola>({});
  const itensNoCarrinho = Object.values(carriola).reduce((a, b) => a + b, 0);

  return (
    <>
      {/* Fundo: a logo fica parada enquanto o conteúdo rola */}
      <div className={ativa === 'inicio' ? 'fundo' : 'fundo suave'} aria-hidden="true">
        <img src={logo} alt="" />
      </div>

      <Cabecalho ativa={ativa} itensNoCarrinho={itensNoCarrinho} />

      <main>
        <Secao id="inicio" imagem="esquerda" enfeites={['chave', 'hidrante']}>
          <div className="abertura">
            <h1 id="inicio-titulo">Hidráulica em Pato Branco, com plantão 24 horas</h1>
            <p>Do vazamento de madrugada à limpeza da caixa d'água, a EMJ atende Pato Branco e região desde 2024.</p>
            <p className="acoes">
              <a className="botao urgente" href="#cadastro" onClick={() => setTipo('urgente')}>
                Pedir reparo urgente
              </a>
              <a className="botao claro" href="#cadastro" onClick={() => setTipo('orcamento')}>
                Solicitar orçamento
              </a>
            </p>
            <ImagemFita src={fotoTorneira} alt="Torneira metálica com gotas de água" />
          </div>
        </Secao>

        <Secao id="servicos" imagem="direita" enfeites={['extintor', 'gas']}>
          <div className="titulo">
            <div>
              <h2 id="servicos-titulo">Serviços para casa e empresa</h2>
              <p>Água, gás, energia e limpeza com a mesma equipe.</p>
            </div>
            <ImagemFita src={fotoCaixa} alt="Profissional da EMJ limpando uma caixa d'água" />
          </div>
          <ul className="servicos">
            {servicos.map((s) => (
              <li key={s.nome}>
                <Icone nome={s.icone} />
                <h3>{s.nome}</h3>
                <p>{s.texto}</p>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="plantao" imagem="direita" enfeites={['hidrante', 'torneira']}>
          <div className="titulo">
            <div>
              <h2 id="plantao-titulo">Vazou? O plantão atende 24 horas</h2>
              <p>Enquanto o atendimento não chega, três cuidados evitam um estrago maior.</p>
              <a className="botao urgente" href="#cadastro" onClick={() => setTipo('urgente')}>
                Pedir reparo urgente
              </a>
            </div>
            <ImagemFita src={fotoGota} alt="Gota de água caindo de uma torneira" />
          </div>
          <ol className="passos">
            {primeirosPassos.map((p) => (
              <li key={p.nome}>
                <Icone nome={p.icone} />
                <h3>{p.nome}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao id="lojinha" imagem="direita" enfeites={['carriola', 'fita']}>
          <div className="titulo">
            <div>
              <h2 id="lojinha-titulo">Lojinha</h2>
              <p>Peças e ferramentas para o dia a dia. Encha a carriola e pague aqui mesmo, no site.</p>
            </div>
            <ImagemFita src={fotoGas} alt="Conexão de tubulação amarela de gás" />
          </div>
          <Lojinha
            carriola={carriola}
            aoMudar={(id, quantidade) => setCarriola((atual) => mudarQuantidade(atual, id, quantidade))}
          />
        </Secao>

        <Secao id="cadastro" imagem="esquerda" enfeites={['chave', 'extintor']}>
          <div className="pedido">
            <div>
              <h2 id="cadastro-titulo">Conte o que você precisa</h2>
              <p>Escolha reparo urgente ou orçamento e deixe seu contato. A resposta vai pelo WhatsApp.</p>
              <ImagemFita src={fotoEletrica} alt="Técnico ajustando um quadro de disjuntores" />
            </div>
            <FormularioHidrante tipo={tipo} aoMudarTipo={setTipo} />
          </div>
        </Secao>
      </main>

      {/* Rodapé: também é a seção Contato do menu */}
      <Secao id="contato" imagem="direita" enfeites={['torneira', 'chave']} como="footer">
        <div className="titulo">
          <div>
            <h2 id="contato-titulo">Fale com a EMJ</h2>
            <address>
              <p>
                <Icone nome="local" /> {contato.endereco}
              </p>
              <p>
                <Icone nome="instagram" /> <a href={contato.instagram.link} target="_blank" rel="noopener noreferrer">{contato.instagram.texto}</a>
              </p>
              <p>
                <Icone nome="whatsapp" />{' '}
                {contato.whatsapp ? <a href={contato.whatsapp.link}>{contato.whatsapp.texto}</a> : 'WhatsApp a confirmar'}
              </p>
              <p>
                <Icone nome="email" />{' '}
                {contato.gmail ? <a href={contato.gmail.link}>{contato.gmail.texto}</a> : 'Gmail a confirmar'}
              </p>
            </address>
          </div>
          <ImagemFita src={fotoSolar} alt="Placas solares em um telhado ao entardecer" />
        </div>
        {/* Assinatura: aqui a logo aparece pequena, no lugar da logo de fundo */}
        <div className="assinatura">
          <img src={logo} alt="Logo da EMJ Hidráulica PB" width={88} height={88} />
          <p>EMJ Hidráulica PB, desde 2024. Todos os direitos reservados.</p>
        </div>
      </Secao>
    </>
  );
}
