import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FORMATOS, PONTOS, formatoPorSlug, type FormatoSlug, type Ponto } from "@/data/triunfo";
import { CartaoPonto } from "@/components/triunfo/cartao-ponto";
import { Mapa } from "@/components/triunfo/mapa";
import { BotaoSelecao } from "@/components/triunfo/selecao";
import { CabecaPagina, Pagina } from "@/components/triunfo/ui";

/*
 * Pontos: o inventario da Triunfo. Quem chega filtra por formato, abre a
 * ficha, monta uma selecao e pede a proposta com os nomes ja na mensagem.
 * No desktop a lista e o mapa ficam lado a lado; no celular um botao alterna.
 */

type Filtro = FormatoSlug | "todos";

/* Quantos pontos aparecem antes do "mostrar todos". Nao e limite de selecao. */
const LIMITE = 10;

const plural = (n: number, um: string, varios: string) => `${n} ${n > 1 ? varios : um}`;

function useLargo(consulta: string) {
  const [largo, setLargo] = useState(() => window.matchMedia(consulta).matches);
  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const ouvir = () => setLargo(mq.matches);
    ouvir();
    mq.addEventListener("change", ouvir);
    return () => mq.removeEventListener("change", ouvir);
  }, [consulta]);
  return largo;
}

const arte = (p: Ponto) => p.resolucao.replace("x", " x ");

function Ficha({ p, fechar }: { p: Ponto; fechar: () => void }) {
  const f = formatoPorSlug(p.formato);
  const linhas = [
    ["Mídia", f?.nome],
    ["Endereço", [p.endereco, p.bairro].filter(Boolean).join(", ")],
    ["Audiência", p.audienciaDia?.valor ?? "A confirmar com a Triunfo"],
    ["No mês", p.audienciaMes?.valor],
    ["Tamanho", p.tamanho?.valor],
    ["Telas", p.telas ? String(p.telas) : null],
    ["Arte", `${arte(p)}, ${p.orientacao}`],
    ["Spot", p.spot],
    ["Horário", p.horario],
    ["Observação", p.observacao],
    ["Fonte", (p.audienciaDia ?? p.audienciaMes)?.fonte],
  ].filter((l): l is [string, string] => Boolean(l[1]));
  return (
    <div className="ficha">
      {p.foto ? <img src={p.foto} alt={`Foto do ponto ${p.nome}`} /> : null}
      <div className="corpo">
        <h3 id="ficha-nome">{p.nome}</h3>
        <dl>
          {linhas.map(([a, b]) => (
            <div key={a} className="contents">
              <dt>{a}</dt>
              <dd>{b}</dd>
            </div>
          ))}
        </dl>
        <div className="linha-btn">
          <BotaoSelecao slug={p.slug} className="btn" />
          <button type="button" className="btn btn-linha" onClick={fechar}>
            Fechar
          </button>
        </div>
        <Link className="abrir" to={`/pontos/${p.slug}`}>
          Abrir a página do ponto
        </Link>
      </div>
    </div>
  );
}

export default function TriunfoPontos() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [tudo, setTudo] = useState(false);
  const [vista, setVista] = useState<"lista" | "mapa">("lista");
  const [ficha, setFicha] = useState<Ponto | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const largo = useLargo("(min-width: 1000px)");

  useEffect(() => {
    document.title = "Pontos de mídia em Maringá, Triunfo OOH";
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (ficha && !d.open) d.showModal();
    if (!ficha && d.open) d.close();
  }, [ficha]);

  const doFiltro = useMemo(() => PONTOS.filter((p) => filtro === "todos" || p.formato === filtro), [filtro]);
  const visiveis = tudo || filtro !== "todos" ? doFiltro : doFiltro.slice(0, LIMITE);

  function filtrar(f: Filtro) {
    setFiltro(f);
    setTudo(false);
  }

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          titulo="Mapa de pontos"
          sub={`São ${PONTOS.length} pontos em Maringá. Filtre por mídia e toque em um ponto para ver a foto, o endereço e a audiência. Os pontos que você adicionar à seleção vão junto no pedido de proposta.`}
        />
      }
    >
      <section className="bloco papel pontos-pag">
        <div className="wrap">
          <div className="filtros" role="group" aria-label="Filtrar por mídia">
            <button type="button" aria-pressed={filtro === "todos"} onClick={() => filtrar("todos")}>
              Todos
            </button>
            {FORMATOS.map((f) => (
              <button key={f.slug} type="button" aria-pressed={filtro === f.slug} onClick={() => filtrar(f.slug)}>
                {f.curto}
              </button>
            ))}
          </div>
          <div className="conta-linha">
            <p className="conta" aria-live="polite">
              {plural(doFiltro.length, "ponto", "pontos")}
              {filtro === "todos" ? " na rede" : ` em ${formatoPorSlug(filtro)?.nome}`}
            </p>
            <div className="alterna" role="group" aria-label="Ver em lista ou no mapa">
              <button type="button" aria-pressed={vista === "lista"} onClick={() => setVista("lista")}>
                Lista
              </button>
              <button type="button" aria-pressed={vista === "mapa"} onClick={() => setVista("mapa")}>
                Mapa
              </button>
            </div>
          </div>

          <div className="busca-grade">
            {largo || vista === "lista" ? (
              <div>
                <ul className="lista">
                  {visiveis.map((p) => (
                    <CartaoPonto key={p.slug} p={p} onFicha={setFicha} />
                  ))}
                </ul>
                {visiveis.length < doFiltro.length ? (
                  <button type="button" className="btn btn-linha mais" onClick={() => setTudo(true)}>
                    Mostrar os {doFiltro.length} pontos
                  </button>
                ) : null}
              </div>
            ) : null}
            {largo || vista === "mapa" ? (
              <div className="busca-mapa">
                <div className="moldura-mapa">
                  <Mapa key={largo ? "lado" : "so"} filtro={filtro} altura={largo ? "min(calc(100vh - 120px), 640px)" : "min(68vh, 560px)"} />
                </div>
                <p className="nota-mapa">Toque em um pino para abrir o ponto.</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <dialog
        ref={dlg}
        className="ficha-dlg"
        aria-labelledby="ficha-nome"
        onClose={() => setFicha(null)}
        onClick={(e) => {
          if (e.target === dlg.current) setFicha(null);
        }}
      >
        {ficha ? <Ficha p={ficha} fechar={() => setFicha(null)} /> : null}
      </dialog>
    </Pagina>
  );
}
