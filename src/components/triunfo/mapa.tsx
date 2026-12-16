import { useEffect, useRef } from "react";
import L from "leaflet";
import { FORMATOS, PONTOS, type FormatoSlug, type Ponto } from "@/data/triunfo";
import { BASE } from "@/rota";

/* Cor do pino por midia. Todas seguram icone branco (contraste acima de 3:1). */
export const COR_FORMATO: Record<FormatoSlug, string> = {
  "paineis-de-led": "#004a86",
  "elevadores-empresariais": "#0b8793",
  "elevador-residencial": "#6d4fd8",
  academias: "#d9480f",
  acim: "#b8235a",
  restaurante: "#2b8a3e",
};

/* Desenho de cada midia, em grade de 24, traco branco. */
export const DESENHO_FORMATO: Record<FormatoSlug, string> = {
  "paineis-de-led": '<rect x="3" y="4" width="18" height="11" rx="1.5"/><path d="M12 15v5M8 20h8"/>',
  "elevadores-empresariais": '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 10l3-3 3 3M9 14l3 3 3-3"/>',
  "elevador-residencial": '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  academias: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
  acim: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7.5h2M13 7.5h2M9 11.5h2M13 11.5h2M10.5 21v-4h3v4"/>',
  restaurante: '<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7M9 3v5M17 21V3c-2 1.5-3 4-3 8h3"/>',
};

const svg = (slug: FormatoSlug, tam: number) =>
  `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DESENHO_FORMATO[slug]}</svg>`;

/** Icone da midia num circulo da cor dela, para legenda, abas e pinos. */
export function IconeFormato({ slug, tam = 34 }: { slug: FormatoSlug; tam?: number }) {
  return (
    <span
      className="icone-formato"
      style={{ background: COR_FORMATO[slug], width: tam, height: tam }}
      dangerouslySetInnerHTML={{ __html: svg(slug, Math.round(tam * 0.56)) }}
    />
  );
}

type Props = {
  filtro?: FormatoSlug | "todos";
  ativo?: string;
  pontos?: Ponto[];
  altura?: string;
  zoom?: number;
  interativo?: boolean;
  /** Pinos com o icone da midia, como na abertura da home. */
  icones?: boolean;
  /** Mapa de fundo, sem clique nem arrasto. */
  decorativo?: boolean;
  /** Ondas em volta dos paineis, no desenho do simbolo da Triunfo, do tamanho do fluxo de carros. */
  ondas?: boolean;
  /** Centro do mapa decorativo, para abrir espaco ao texto. */
  centro?: [number, number];
};

export function Mapa({ filtro = "todos", ativo, pontos = PONTOS, altura = "min(70vh, 620px)", zoom = 13, interativo = true, icones = false, decorativo = false, ondas = false, centro }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const mapa = useRef<L.Map | null>(null);
  const camada = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!el.current || mapa.current) return;
    const m = L.map(el.current, {
      center: [-23.4245, -51.935],
      zoom,
      scrollWheelZoom: false,
      dragging: interativo && !decorativo,
      zoomControl: interativo && !decorativo,
      touchZoom: !decorativo,
      doubleClickZoom: !decorativo,
      boxZoom: !decorativo,
      keyboard: !decorativo,
      attributionControl: true,
    });
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Mapa &copy; Esri, OpenStreetMap",
      maxZoom: 16,
    }).addTo(m);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16,
      pane: "overlayPane",
    }).addTo(m);
    mapa.current = m;
    camada.current = L.layerGroup().addTo(m);
    return () => {
      m.remove();
      mapa.current = null;
    };
  }, [interativo, zoom]);

  useEffect(() => {
    const m = mapa.current;
    const g = camada.current;
    if (!m || !g) return;
    g.clearLayers();
    const visiveis = pontos.filter((p) => p.lat != null && p.lng != null && (filtro === "todos" || p.formato === filtro));
    const limites: L.LatLngExpression[] = [];
    // ACIM tem tres pontos no mesmo predio: o deslocamento ja vem no dado.
    for (const p of visiveis) {
      const cor = COR_FORMATO[p.formato];
      const f = FORMATOS.find((x) => x.slug === p.formato)!;
      // 90 mil carros por dia vira uma onda de ~120px; 17 mil, de ~73px.
      const mil = ondas && p.formato === "paineis-de-led" && p.audienciaDia ? parseFloat(p.audienciaDia.valor) : 0;
      const onda = mil ? `<span class="pino-onda" style="--o:${Math.round(36 + Math.sqrt(mil) * 9)}px"></span>` : "";
      const icone = icones
        ? L.divIcon({
            className: "",
            html: `<div class="pino-icone" style="background:${cor}">${onda}${svg(p.formato, 18)}</div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
          })
        : L.divIcon({
            className: "",
            html: `<div class="pino ${p.slug === ativo ? "pino-ativo" : ""}" style="background:${cor}"></div>`,
            iconSize: p.slug === ativo ? [22, 22] : [16, 16],
            iconAnchor: p.slug === ativo ? [11, 11] : [8, 8],
          });
      const mk = L.marker([p.lat!, p.lng!], { icon: icone, title: p.nome, keyboard: !decorativo, interactive: !decorativo });
      if (decorativo) {
        mk.addTo(g);
        limites.push([p.lat!, p.lng!]);
        continue;
      }
      const numero = p.audienciaDia?.valor ?? (p.telas ? `${p.telas} ${p.telas > 1 ? "telas" : "tela"}` : f.curto);
      mk.bindPopup(
        `<a href="${BASE}/pontos/${p.slug}" style="display:block;text-decoration:none;color:#0b1320">
          ${p.foto ? `<img src="${p.foto}" alt="" style="width:100%;height:120px;object-fit:cover;display:block">` : ""}
          <div style="padding:10px 12px 12px">
            <p style="font-size:12px;color:#5b6573">${f.nome}</p>
            <p style="font-weight:700;font-size:15px;margin-top:2px">${p.nome}</p>
            <p style="margin-top:4px">${numero}</p>
            <p style="margin-top:8px;color:#004a86;font-weight:700">Ver o ponto</p>
          </div>
        </a>`,
      );
      mk.addTo(g);
      limites.push([p.lat!, p.lng!]);
    }
    if (decorativo) {
      // Perto o bastante para os pinos se espalharem pela tela toda, como um cenario.
      const largo = (el.current?.clientWidth ?? 0) >= 1000;
      m.setView(largo ? (centro ?? [-23.4255, -51.9325]) : [-23.408, -51.9325], largo ? 15 : 14);
    } else if (ativo) {
      const a = visiveis.find((p) => p.slug === ativo);
      if (a) m.setView([a.lat!, a.lng!], 15);
    } else if (limites.length > 1) {
      m.fitBounds(L.latLngBounds(limites), { padding: decorativo ? [60, 60] : [40, 40], maxZoom: 15 });
    } else if (limites.length === 1) {
      m.setView(limites[0], 15);
    }
  }, [filtro, ativo, pontos]);

  return decorativo ? (
    <div ref={el} style={{ height: altura, width: "100%" }} aria-hidden="true" />
  ) : (
    <div ref={el} style={{ height: altura, width: "100%" }} role="region" aria-label="Mapa dos pontos da Triunfo em Maringá" />
  );
}
