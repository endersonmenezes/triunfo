import { useSyncExternalStore } from "react";
import { pontoPorSlug, whatsappLink } from "@/data/triunfo";

/*
 * Selecao de pontos.
 *
 * O visitante marca os pontos que interessam e o pedido de proposta sai pelo
 * WhatsApp ja com os nomes. Fica guardada no navegador de quem esta vendo;
 * se o navegador nao deixar guardar, a selecao vale ate fechar a aba.
 */

const CHAVE = "triunfo-selecao";

function ler(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE) ?? "[]");
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string" && !!pontoPorSlug(s)) : [];
  } catch {
    return [];
  }
}

let lista: string[] = ler();
const ouvintes = new Set<() => void>();

function gravar(nova: string[]) {
  lista = nova;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(nova));
  } catch {
    // sem armazenamento: segue so na memoria
  }
  ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
  ouvintes.add(f);
  return () => {
    ouvintes.delete(f);
  };
}

export function alternarSelecao(slug: string) {
  gravar(lista.includes(slug) ? lista.filter((s) => s !== slug) : [...lista, slug]);
}

export function useSelecao() {
  const atual = useSyncExternalStore(assinar, () => lista);
  return {
    lista: atual,
    tem: (slug: string) => atual.includes(slug),
    alternar: alternarSelecao,
    limpar: () => gravar([]),
  };
}

export function BotaoSelecao({ slug, className = "" }: { slug: string; className?: string }) {
  const { tem, alternar } = useSelecao();
  const marcado = tem(slug);
  return (
    <button type="button" className={className} aria-pressed={marcado} onClick={() => alternar(slug)}>
      {marcado ? "Na seleção, tirar" : "Adicionar à seleção"}
    </button>
  );
}

export function BarraSelecao() {
  const { lista, limpar } = useSelecao();
  if (lista.length === 0) return null;
  const nomes = lista.map((s) => pontoPorSlug(s)?.nome).filter(Boolean);
  return (
    <div className="selecao" role="region" aria-label="Sua seleção de pontos">
      <div className="wrap">
        <p aria-live="polite">
          {lista.length} {lista.length > 1 ? "pontos" : "ponto"} na seleção
        </p>
        <div className="lado">
          <button type="button" className="limpar" onClick={limpar}>
            Limpar
          </button>
          <a className="btn" href={whatsappLink(nomes.join("; "))} target="_blank" rel="noreferrer">
            Pedir disponibilidade
          </a>
        </div>
      </div>
    </div>
  );
}
