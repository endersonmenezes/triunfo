import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CASES, EMPRESA, FONTE_KIT, FORMATOS, NUMEROS, PONTOS, formatoPorSlug, pontosDoFormato, whatsappLink, type FormatoSlug } from "@/data/triunfo";
import { IconeFormato, Mapa } from "@/components/triunfo/mapa";
import { IconeWhats, Pagina } from "@/components/triunfo/ui";

/*
 * Home da Triunfo. Do Apple Ads ficou so a ideia (abrir no mapa, video real,
 * claro com o azul da marca); a composicao sai do mundo da Triunfo: ondas do
 * simbolo dela em volta dos paineis, letreiro de LED com os pontos, numeros
 * ao lado do video e o diferencial do briefing, cobertura e segmentacao.
 * A rota "o dia de Maringa" saiu a pedido do Joao Rafael em 25/11/2026.
 */

const M = "/triunfo/media/";

/* Letreiro da abertura: os pontos com audiencia, rodando como um painel de LED. */
function Letreiro() {
  const itens = PONTOS.filter((p) => p.audienciaDia).map((p) => ({ nome: p.nome, aud: p.audienciaDia!.valor }));
  const linha = (oculta: boolean) => (
    <ul className="letreiro-linha" aria-hidden={oculta || undefined}>
      {itens.map((i) => (
        <li key={i.nome}>
          <b>{i.nome}</b> {i.aud}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="letreiro" role="region" aria-label="Pontos da Triunfo e audiência por dia">
      <div className="letreiro-trilho">
        {linha(false)}
        {linha(true)}
      </div>
    </div>
  );
}

/* Video da rede ao lado dos numeros. */
function VideoNumeros() {
  const ref = useRef<HTMLVideoElement>(null);
  const [parado, setParado] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
      setParado(true);
    }
  }, []);
  function alternar() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => undefined);
      setParado(false);
    } else {
      v.pause();
      setParado(true);
    }
  }
  return (
    <section className="h-bloco marinho">
      <div className="wrap vn">
        <div className="vn-video">
          <video
            ref={ref}
            src={M + "rede.mp4"}
            poster={M + "rede.jpg"}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Telas da Triunfo em Maringá: painel de LED, prédios comerciais, elevador, academia e restaurante"
          />
          <button type="button" className="rede-pausa" onClick={alternar} aria-label={parado ? "Tocar o vídeo" : "Pausar o vídeo"}>
            {parado ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            )}
          </button>
        </div>
        <div className="vn-numeros">
          <h2>Triunfo em números</h2>
          <p className="vn-mor">
            <b>+80</b>
            <span>telas publicitárias em Maringá</span>
          </p>
          <ul>
            {NUMEROS.map((n) => (
              <li key={n.n}>
                <b>{n.n}</b>
                <span>{n.rotulo}</span>
              </li>
            ))}
          </ul>
          <p className="t-fonte">Fonte: {FONTE_KIT}. O total de telas é o informado pela Triunfo em novembro de 2026.</p>
        </div>
      </div>
    </section>
  );
}

const SEGMENTADAS: FormatoSlug[] = ["elevadores-empresariais", "academias", "acim", "restaurante", "elevador-residencial"];

const PASSOS = [
  { t: "Você pede", p: "Conta o objetivo da campanha e pede a disponibilidade dos pontos." },
  { t: "A Triunfo planeja", p: "A equipe comercial indica os pontos conforme objetivo e orçamento." },
  { t: "A campanha vai ao ar", p: "A Triunfo programa e veicula as peças nas telas escolhidas." },
  { t: "Acompanhamento", p: "Suporte comercial e acompanhamento até o fim da campanha." },
];

export default function TriunfoHome() {
  const [grande, ...outros] = CASES;
  const led = formatoPorSlug("paineis-de-led")!;

  useEffect(() => {
    document.title = "Triunfo OOH, mídia out of home em Maringá";
  }, []);

  return (
    <Pagina
      semPreRodape
      cabeca={
        <section className="abertura">
          <div className="mapa-fundo">
            <Mapa decorativo icones ondas altura="100%" centro={[-23.4255, -51.947]} />
          </div>
          <div className="abertura-veu" aria-hidden="true" />
          <div className="wrap abertura-texto">
            <p className="abertura-rotulo">Mídia out of home em Maringá</p>
            <h1>{EMPRESA.assinatura}</h1>
            <p className="abertura-sub">
              Mais de 80 telas publicitárias conectando marcas a {EMPRESA.audienciaDia}.
            </p>
            <div className="abertura-acoes">
              <a className="btn" href={whatsappLink()} target="_blank" rel="noreferrer">
                <IconeWhats />
                Quero anunciar com a Triunfo
              </a>
              <Link className="btn btn-linha" to="/pontos">
                Explorar o mapa
              </Link>
            </div>
            <ul className="legenda" aria-label="Mídias no mapa">
              {FORMATOS.map((f) => (
                <li key={f.slug}>
                  <IconeFormato slug={f.slug} tam={20} />
                  {f.curto}
                </li>
              ))}
            </ul>
          </div>
          <Letreiro />
        </section>
      }
    >
      <VideoNumeros />

      <section className="h-bloco">
        <div className="wrap">
          <h2 className="h-titulo">Cobertura, segmentação ou as duas</h2>
          <div className="estrategias">
            <div className="estrategia cobertura">
              <img src={M + "q-led.jpg"} alt="" aria-hidden="true" className="cobertura-foto" loading="lazy" />
              <p className="estrategia-nome">Cobertura</p>
              <h3>Painéis de LED nas principais avenidas, para a cidade inteira ver a sua marca.</h3>
              <ul>
                {led.numeros.map((n) => (
                  <li key={n.valor}>{n.valor}</li>
                ))}
              </ul>
              <Link className="estrategia-link" to="/formatos/paineis-de-led">
                Ver os {pontosDoFormato("paineis-de-led").length} painéis
              </Link>
            </div>
            <div className="estrategia segmento">
              <p className="estrategia-nome">Segmentação</p>
              <h3>Telas onde o público certo está, escolhidas por localização e perfil.</h3>
              <ul className="estrategia-midias">
                {SEGMENTADAS.map((s) => {
                  const f = formatoPorSlug(s)!;
                  return (
                    <li key={s}>
                      <Link to={`/formatos/${s}`}>
                        <IconeFormato slug={s} tam={28} />
                        <span>
                          <b>{f.nome}</b>
                          {f.numeros[0].valor}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="combinado">
            <p>
              <b>As duas juntas.</b> O plano combinado é montado conforme o objetivo e o orçamento do anunciante.
            </p>
            <a className="btn" href={whatsappLink("plano combinado")} target="_blank" rel="noreferrer">
              Quero um plano combinado
            </a>
          </div>
        </div>
      </section>

      <section className="h-bloco cinza">
        <div className="wrap">
          <div className="h-cab">
            <h2 className="h-titulo">Quem já anunciou</h2>
            <Link className="link-azul" to="/cases">
              Ver cases e imprensa
            </Link>
          </div>
          <div className="cases-mosaico">
            <article className="case-grande">
              <img src={grande.foto} alt={grande.fotoAlt} loading="lazy" />
              <div className="case-grande-texto">
                <p className="case-quando">{grande.periodo}</p>
                <h3>{grande.cliente}</h3>
                <p>{grande.titulo}</p>
                {grande.imprensa ? (
                  <a href={grande.imprensa} target="_blank" rel="noreferrer">
                    Ler no Maringá Post
                  </a>
                ) : null}
              </div>
            </article>
            {outros.map((c) => (
              <article className="case-menor" key={c.cliente}>
                <img src={c.foto} alt={c.fotoAlt} loading="lazy" />
                <div>
                  <p className="case-quando">{c.periodo}</p>
                  <h3>{c.cliente}</h3>
                  <p>{c.titulo}</p>
                  {c.imprensa ? (
                    <a className="link-azul" href={c.imprensa} target="_blank" rel="noreferrer">
                      Ler no Maringá Post
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="h-bloco">
        <div className="wrap fim-grade">
          <div>
            <h2 className="h-titulo">Como funciona</h2>
            <ol className="passos-coluna">
              {PASSOS.map((s, i) => (
                <li key={s.t}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.p}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link className="link-azul" to="/anunciantes/medidas">
              Ver as medidas da arte de cada mídia
            </Link>
          </div>
          <div className="cartao-contato">
            <img src="/triunfo/marca/icone-branco.png" alt="" aria-hidden="true" className="cartao-simbolo" />
            <h2>Quero anunciar com a Triunfo</h2>
            <p>Peça informações, a disponibilidade dos pontos e uma proposta personalizada. Não há tabela fixa: o plano sai do seu objetivo.</p>
            <a className="btn btn-claro" href={whatsappLink()} target="_blank" rel="noreferrer">
              <IconeWhats />
              Chamar no WhatsApp
            </a>
            <p className="cartao-fone">{EMPRESA.whatsappVisivel}</p>
            <Link to="/contato">Prefere o formulário? Solicitar proposta</Link>
          </div>
        </div>
      </section>
    </Pagina>
  );
}
