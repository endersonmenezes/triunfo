import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { FAQ, FORMATOS, pontosDoFormato } from "@/data/triunfo";
import { ANUNCIANTES, CabecaPagina, Pagina, useCopiar, zap } from "@/components/triunfo/ui";

/*
 * Para anunciantes: tres paginas com o mesmo submenu. Como funciona, as
 * medidas da arte para quem produz a peca e as perguntas frequentes.
 */

const SECAO = { nome: "Para anunciantes", paginas: ANUNCIANTES };
const TRILHA = [{ to: "/anunciantes", nome: "Para anunciantes" }];

/* Os passos do briefing (itens 8 e 15), na ordem em que acontecem. */
const PASSOS = [
  {
    t: "Pedido de proposta",
    p: "Você conta o objetivo da campanha e pede informações, a disponibilidade dos pontos e uma proposta comercial.",
  },
  { t: "Planejamento dos pontos", p: "A equipe comercial indica os pontos conforme o objetivo e o orçamento da campanha." },
  { t: "Programação e veiculação", p: "A Triunfo programa e veicula as peças nas telas escolhidas." },
  { t: "Acompanhamento", p: "A campanha tem suporte comercial e acompanhamento da Triunfo." },
];

export default function TriunfoComoFunciona() {
  useEffect(() => {
    document.title = "Como anunciar na Triunfo OOH";
  }, []);

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          titulo="Como funciona"
          secao={SECAO}
          sub="Não há tabela fixa. Os planos são personalizados conforme o objetivo e o orçamento do anunciante."
        />
      }
    >
      <section className="bloco papel">
        <div className="wrap etapas">
          <ol className="etapas-lista">
            {PASSOS.map((s, i) => (
              <li key={s.t}>
                <span className="n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h2>{s.t}</h2>
                  <p>{s.p}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="etapas-lado">
            <h2>Antes de pedir a proposta</h2>
            <p>Veja as medidas da arte e monte a sua seleção de pontos no mapa. A seleção vai junto com o pedido.</p>
            <Link className="link-acao" to="/anunciantes/medidas">
              Medidas da arte
            </Link>
            <Link className="link-acao" to="/pontos">
              Mapa de pontos
            </Link>
            <Link className="btn" to="/contato">
              Solicitar proposta
            </Link>
          </aside>
        </div>
      </section>
    </Pagina>
  );
}

type Linha = { onde: string; arte: string; spot: string };
type Grupo = { orientacao: "horizontal" | "vertical"; arte: string; linhas: Linha[] };

/* Medidas por orientacao. Formato com tudo igual vira uma linha; se os pontos diferem, uma por ponto. */
function gruposDeArte(): Grupo[] {
  const grupos: Record<string, Grupo> = {};
  FORMATOS.forEach((f) => {
    const ps = pontosDoFormato(f.slug);
    const unico = new Set(ps.map((p) => `${p.resolucao}|${p.spot}|${p.orientacao}`)).size === 1;
    (unico ? ps.slice(0, 1) : ps).forEach((p) => {
      const g = (grupos[p.orientacao] ??= { orientacao: p.orientacao, arte: p.resolucao.replace("x", " x "), linhas: [] });
      g.linhas.push({ onde: unico ? f.nome : p.nome, arte: p.resolucao.replace("x", " x "), spot: p.spot });
    });
  });
  return ["horizontal", "vertical"].map((o) => grupos[o]).filter(Boolean);
}

export function TriunfoMedidas() {
  const grupos = useMemo(gruposDeArte, []);
  const medidas = useRef<HTMLDivElement>(null);
  const { aviso, copiar } = useCopiar();

  useEffect(() => {
    document.title = "Medidas da arte, Triunfo OOH";
  }, []);

  const texto =
    "Triunfo OOH, medidas de arte\n" +
    grupos.flatMap((g) => g.linhas.map((l) => `${l.onde} | ${l.arte} | ${g.orientacao} | spot de ${l.spot}`)).join("\n");

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          trilha={TRILHA}
          titulo="Medidas da arte"
          secao={SECAO}
          sub="São duas medidas. A arte horizontal serve para as telas da rua e as TVs; a vertical, para elevadores, totens e academias."
        />
      }
    >
      <section className="bloco papel">
        <div className="wrap">
          <div className="medidas" ref={medidas}>
            {grupos.map((g) => (
              <div key={g.orientacao} className={`medida ${g.orientacao}`}>
                <div className="tela-area">
                  <div className="tela" role="img" aria-label={`Arte ${g.orientacao}, ${g.arte} pixels`}>
                    <b>{g.arte}</b>
                    <span>{g.orientacao === "horizontal" ? "Horizontal" : "Vertical"}</span>
                  </div>
                </div>
                <dl>
                  {g.linhas.map((l) => (
                    <div key={l.onde}>
                      <dt>{l.onde}</dt>
                      <dd>
                        {l.arte !== g.arte ? `${l.arte}, ` : ""}spot de {l.spot}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="linha-btn">
            <button type="button" className="btn" onClick={() => copiar(texto, medidas.current)}>
              Copiar as medidas
            </button>
            <a className="link-acao" href={zap("Olá! Sou de agência e quero receber o mídia kit 2026 da Triunfo.")} target="_blank" rel="noreferrer">
              Pedir o mídia kit 2026 pelo WhatsApp
            </a>
            <span className="copiado" role="status">
              {aviso}
            </span>
          </div>
        </div>
      </section>
    </Pagina>
  );
}

export function TriunfoPerguntas() {
  useEffect(() => {
    document.title = "Perguntas frequentes, Triunfo OOH";
  }, []);

  return (
    <Pagina cabeca={<CabecaPagina trilha={TRILHA} titulo="Perguntas frequentes" secao={SECAO} />}>
      <section className="bloco papel">
        <div className="wrap perguntas">
          <div className="faq">
            {FAQ.map((q) => (
              <div key={q.p}>
                <h2>{q.p}</h2>
                <p>{q.r}</p>
              </div>
            ))}
          </div>
          <aside className="etapas-lado">
            <h2>Ficou outra dúvida?</h2>
            <p>Prazo de campanha, frequência de exibição e envio do material a equipe comercial da Triunfo explica no contato, pelo formulário ou pelo WhatsApp.</p>
            <Link className="btn" to="/contato">
              Falar com a Triunfo
            </Link>
          </aside>
        </div>
      </section>
    </Pagina>
  );
}
