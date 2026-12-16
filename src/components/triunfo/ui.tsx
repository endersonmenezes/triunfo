import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { EMPRESA, FORMATOS, whatsappLink } from "@/data/triunfo";
import { BarraSelecao, useSelecao } from "./selecao";

/** Link de WhatsApp com um texto livre (o whatsappLink do dado monta o pedido de ponto). */
export function zap(texto: string) {
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function IconeWhats({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.17-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function BotaoWhats({
  contexto,
  rotulo = "Quero anunciar com a Triunfo",
  estilo = "escuro",
  className = "",
}: {
  contexto?: string;
  rotulo?: string;
  estilo?: "ciano" | "escuro" | "claro" | "linha";
  className?: string;
}) {
  return (
    <a href={whatsappLink(contexto)} target="_blank" rel="noreferrer" className={`btn btn-${estilo} ${className}`}>
      <IconeWhats />
      {rotulo}
    </a>
  );
}

/*
 * Copiar para a area de transferencia. Quando o navegador recusa, o texto
 * fica selecionado e o aviso diz isso, em vez de fingir que copiou.
 */
export function useCopiar() {
  const [aviso, setAviso] = useState("");
  async function copiar(texto: string, alvo?: HTMLElement | null) {
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Copiado");
    } catch {
      if (alvo) {
        const faixa = document.createRange();
        faixa.selectNodeContents(alvo);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(faixa);
        setAviso("Selecionado, é só copiar");
      } else {
        setAviso("Não deu para copiar por aqui");
      }
    }
  }
  return { aviso, copiar };
}

/* Os itens do menu. Cada grupo tem a sua pagina e, quando existe, um submenu. */
export type ItemMenu = { to: string; nome: string; filhos?: { to: string; nome: string }[] };

export const ANUNCIANTES = [
  { to: "/anunciantes", nome: "Como funciona" },
  { to: "/anunciantes/medidas", nome: "Medidas da arte" },
  { to: "/anunciantes/perguntas", nome: "Perguntas frequentes" },
];

export const INSTITUCIONAL = [
  { to: "/sobre", nome: "Quem somos" },
  { to: "/cases", nome: "Cases e imprensa" },
];

export const MENU: ItemMenu[] = [
  {
    to: "/formatos",
    nome: "Mídias",
    filhos: [{ to: "/formatos", nome: "Todas as mídias" }, ...FORMATOS.map((f) => ({ to: `/formatos/${f.slug}`, nome: f.nome }))],
  },
  { to: "/pontos", nome: "Pontos" },
  { to: "/anunciantes", nome: "Para anunciantes", filhos: ANUNCIANTES },
  { to: "/sobre", nome: "A Triunfo", filhos: INSTITUCIONAL },
  { to: "/contato", nome: "Contato" },
];

/* O grupo fica marcado em qualquer pagina dele, inclusive nas do submenu. */
function grupoAtivo(item: ItemMenu, pathname: string) {
  const caminhos = [item.to, ...(item.filhos ?? []).map((f) => f.to)];
  return caminhos.some((c) => pathname === c || pathname.startsWith(c + "/"));
}

/*
 * Cabecalho do site: uma faixa fina com o contato e, abaixo, o logo, o menu
 * com submenus e o botao de proposta. No celular o menu abre a lista inteira.
 */
export function Topo() {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setAberto(false), [pathname]);
  return (
    <header className="site-cab">
      <div className="topo-barra">
        <div className="wrap topo">
          <Link to="/" aria-label="Triunfo OOH, página inicial">
            <img src="/triunfo/marca/logo-h.png" alt="Triunfo Media Out of Home" width={560} height={164} />
          </Link>
          <nav aria-label="Menu principal" className="topo-nav">
            <ul>
              {MENU.map((m) => (
                <li key={m.to} className={m.filhos ? "tem-sub" : undefined}>
                  <Link to={m.to} aria-current={grupoAtivo(m, pathname) ? "page" : undefined}>
                    {m.nome}
                  </Link>
                  {m.filhos ? (
                    <ul className="sub">
                      {m.filhos.map((f) => (
                        <li key={f.to}>
                          <NavLink to={f.to} end>
                            {f.nome}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
          <a className="btn topo-cta" href={whatsappLink()} target="_blank" rel="noreferrer">
            Quero anunciar
          </a>
          <button type="button" className="topo-menu" aria-expanded={aberto} aria-controls="menu-cel" onClick={() => setAberto(!aberto)}>
            {aberto ? "Fechar" : "Menu"}
          </button>
        </div>
        {aberto ? (
          <nav id="menu-cel" className="menu-cel wrap" aria-label="Menu principal">
            <NavLink to="/" end className="grupo">
              Início
            </NavLink>
            {MENU.map((m) => (
              <div key={m.to}>
                <NavLink to={m.to} end className="grupo">
                  {m.nome}
                </NavLink>
                {m.filhos ? (
                  <div className="filhos">
                    {m.filhos.map((f) => (
                      <NavLink key={f.to} to={f.to} end>
                        {f.nome}
                      </NavLink>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <a className="btn" href={whatsappLink()} target="_blank" rel="noreferrer">
              <IconeWhats />
              Quero anunciar com a Triunfo
            </a>
            <p className="menu-cel-fone">
              WhatsApp <a href={whatsappLink()}>{EMPRESA.whatsappVisivel}</a>
            </p>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

/*
 * Cabeca das paginas internas: o caminho ate a pagina, o titulo e, quando a
 * secao tem mais de uma pagina, o submenu dela embaixo.
 */
export function CabecaPagina({
  trilha = [],
  titulo,
  sub,
  midia,
  secao,
  children,
}: {
  trilha?: { to: string; nome: string }[];
  titulo: string;
  sub?: ReactNode;
  midia?: ReactNode;
  secao?: { nome: string; paginas: { to: string; nome: string }[] };
  children?: ReactNode;
}) {
  return (
    <div className={"cabeca-pag" + (midia ? " com-midia" : "")}>
      <div className="wrap cabeca-grade">
        <div className="cabeca-texto">
          <nav aria-label="Você está em" className="trilha">
            <ol>
              <li>
                <Link to="/">Início</Link>
              </li>
              {trilha.map((t) => (
                <li key={t.to}>
                  <Link to={t.to}>{t.nome}</Link>
                </li>
              ))}
              <li aria-current="page">{titulo}</li>
            </ol>
          </nav>
          <h1>{titulo}</h1>
          {sub ? <p className="sub">{sub}</p> : null}
          {children}
        </div>
        {midia ? <div className="cabeca-midia">{midia}</div> : null}
      </div>
      {secao ? (
        <nav className="subnav" aria-label={secao.nome}>
          <div className="wrap">
            {secao.paginas.map((p) => (
              <NavLink key={p.to} to={p.to} end>
                {p.nome}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}

/** Link para o formulario de contato, ja com o ponto ou o formato marcado. */
export const linkProposta = (q?: { ponto?: string; formato?: string }) =>
  "/contato" + (q?.ponto ? `?ponto=${q.ponto}` : q?.formato ? `?formato=${q.formato}` : "");

/* Faixa curta antes do rodape, como nos sites de midia: uma frase e o caminho do contato. */
function PreRodape() {
  return (
    <section className="pre-rodape">
      <div className="wrap">
        <div>
          <h2>Quer anunciar na Triunfo?</h2>
          <p>Conte o objetivo da campanha e receba uma proposta personalizada.</p>
        </div>
        <div className="pre-acoes">
          <a className="btn" href={whatsappLink()} target="_blank" rel="noreferrer">
            <IconeWhats />
            Quero anunciar com a Triunfo
          </a>
          <Link className="link-acao" to="/contato">
            Solicitar proposta pelo formulário
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Rodape com o mapa do site inteiro e os contatos. */
export function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-grade">
        <div className="rodape-marca">
          <img src="/triunfo/marca/logo-h.png" alt="Triunfo Media Out of Home" width={560} height={164} loading="lazy" />
          <p>
            Painéis de LED, elevadores, academias, ACIM e restaurante em {EMPRESA.cidade}, {EMPRESA.uf}. Desde {EMPRESA.fundacao}.
          </p>
        </div>
        <nav aria-label="Mídias">
          <h2>Mídias</h2>
          {FORMATOS.map((f) => (
            <Link key={f.slug} to={`/formatos/${f.slug}`}>
              {f.nome}
            </Link>
          ))}
          <Link to="/pontos">Mapa de pontos</Link>
        </nav>
        <nav aria-label="Para anunciantes">
          <h2>Para anunciantes</h2>
          {ANUNCIANTES.map((a) => (
            <Link key={a.to} to={a.to}>
              {a.nome}
            </Link>
          ))}
          <Link to="/contato">Solicitar proposta</Link>
        </nav>
        <nav aria-label="A Triunfo">
          <h2>A Triunfo</h2>
          {INSTITUCIONAL.map((a) => (
            <Link key={a.to} to={a.to}>
              {a.nome}
            </Link>
          ))}
          <Link to="/contato">Contato</Link>
        </nav>
        <div className="rodape-contato">
          <h2>Atendimento</h2>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            WhatsApp {EMPRESA.whatsappVisivel}
          </a>
          <a href={`https://www.instagram.com/${EMPRESA.instagram}/`} target="_blank" rel="noreferrer">
            Instagram @{EMPRESA.instagram}
          </a>
          <span>
            {EMPRESA.cidade}, {EMPRESA.uf}
          </span>
        </div>
      </div>
      <div className="wrap fim">
        <span>{EMPRESA.nome}. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}

/* Botao permanente de WhatsApp (briefing, itens 25 e 29). Some quando a barra da selecao aparece. */
function WhatsFlutuante() {
  return (
    <a className="whats-flutuante" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Falar com a Triunfo no WhatsApp">
      <IconeWhats className="h-7 w-7" />
    </a>
  );
}

export function Pagina({
  cabeca,
  children,
  semPreRodape = false,
}: {
  cabeca?: ReactNode;
  children: ReactNode;
  semPreRodape?: boolean;
}) {
  const { lista } = useSelecao();
  return (
    <>
      <Topo />
      {cabeca}
      <main>{children}</main>
      {semPreRodape ? null : <PreRodape />}
      <Rodape />
      {lista.length > 0 ? <BarraSelecao /> : <WhatsFlutuante />}
    </>
  );
}
