/*
 * Dados da Triunfo OOH.
 *
 * REGRA DESTE ARQUIVO: nenhum numero e inventado.
 * Fontes, todas entregues pela propria Triunfo em 14/10/2026:
 *   PLANILHA = "Telas Publicitarias em Maringa - Triunfo OOH.xlsx"
 *              (endereco, tamanho, resolucao, tempo de spot, coordenada)
 *   KIT      = "Midia Kit - 2026 atualizado.pdf" (audiencia e telas por ponto)
 * Quando o dado nao existe, o campo fica null e o site nao publica o numero.
 *
 * Os textos saem das palavras da propria Triunfo (briefing e midia kit).
 */

export const FONTE_KIT = "Mídia Kit Triunfo 2026";
export const FONTE_PLANILHA = "Planilha de telas Triunfo, 2026";

export type Medida = { valor: string; fonte: string };

export type FormatoSlug =
  | "paineis-de-led"
  | "elevadores-empresariais"
  | "elevador-residencial"
  | "academias"
  | "acim"
  | "restaurante";

export type Formato = {
  slug: FormatoSlug;
  nome: string;
  curto: string;
  descricao: string;
  numeros: Medida[];
  foto: string;
  fotoAlt: string;
};

export type Ponto = {
  slug: string;
  nome: string;
  formato: FormatoSlug;
  endereco: string;
  bairro: string | null;
  lat: number | null;
  lng: number | null;
  foto: string | null;
  audienciaDia: Medida | null;
  audienciaMes: Medida | null;
  tamanho: Medida | null;
  telas: number | null;
  resolucao: string;
  spot: string;
  horario: string | null;
  orientacao: "horizontal" | "vertical";
  observacao?: string;
};

export const EMPRESA = {
  nome: "Triunfo OOH",
  cidade: "Maringá",
  uf: "PR",
  fundacao: 2017,
  instagram: "triunfomediaooh",
  whatsapp: "5544991444466",
  whatsappVisivel: "(44) 99144-4466",
  assinatura: "Sua marca presente onde Maringá acontece.",
  // Total informado pelo João Rafael no grupo em 25/11/2026 ("já passamos 80 telas"). A planilha de 14/10 ainda é a de antes.
  telas: "mais de 80",
  // Soma da audiência por dia de cada ponto no mídia kit 2026: 316 mil carros (LED), 10,1 mil pessoas (elevadores), 10 mil alunos (academias).
  audienciaDia: "mais de 330 mil pessoas e veículos por dia",
};

const P = "/triunfo/pontos/";

export const FORMATOS: Formato[] = [
  {
    slug: "paineis-de-led",
    nome: "Painéis de LED",
    curto: "Painéis de LED",
    descricao: "A Triunfo tem 8 painéis de LED nas principais avenidas de Maringá.",
    numeros: [
      { valor: "8 milhões de impactos por mês", fonte: FONTE_KIT },
      { valor: "90 mil carros por dia no maior ponto", fonte: FONTE_KIT },
    ],
    foto: P + "aabb.jpg",
    fotoAlt: "Painel de LED da Triunfo aceso no fim da tarde, na AABB",
  },
  {
    slug: "elevadores-empresariais",
    nome: "Elevadores empresariais",
    curto: "Elevadores",
    descricao: "As telas ficam dentro dos elevadores de 6 edifícios comerciais de Maringá.",
    numeros: [
      { valor: "250 mil pessoas por mês", fonte: FONTE_KIT },
      { valor: "23 telas em 6 edifícios", fonte: FONTE_PLANILHA },
    ],
    foto: P + "le-monde.jpg",
    fotoAlt: "Hall do edifício Le Monde",
  },
  {
    slug: "academias",
    nome: "Academias e Estação Acqua",
    curto: "Academias",
    descricao: "As telas ficam em 10 academias de Maringá e no Colégio Platão, onde está a Estação Acqua, um bebedouro com tela.",
    numeros: [
      { valor: "10 mil alunos por dia", fonte: FONTE_KIT },
      { valor: "10 academias e 1 colégio", fonte: FONTE_KIT },
    ],
    foto: P + "platao.jpg",
    fotoAlt: "Estação Acqua com tela no Colégio Platão",
  },
  {
    slug: "acim",
    nome: "ACIM",
    curto: "ACIM",
    descricao:
      "Na Associação Comercial e Empresarial de Maringá há uma TV de 75 polegadas na recepção, dois totens de 65 polegadas e telas nos dois elevadores.",
    numeros: [
      { valor: "6.500 pessoas por mês", fonte: FONTE_KIT },
      { valor: "5 mil associados", fonte: FONTE_KIT },
    ],
    foto: P + "acim-totem.jpg",
    fotoAlt: "Totem de 65 polegadas na ACIM",
  },
  {
    slug: "elevador-residencial",
    nome: "Elevador residencial",
    curto: "Residencial",
    descricao: "São 4 telas nos elevadores do condomínio Vivá, na Vila Nova.",
    numeros: [{ valor: "4 telas", fonte: FONTE_PLANILHA }],
    foto: P + "viva-tela.jpg",
    fotoAlt: "Tela no elevador do condomínio Vivá",
  },
  {
    slug: "restaurante",
    nome: "TV corporativa em restaurante",
    curto: "Restaurante",
    descricao: "São 4 telas na Cachaçaria Água Doce, frequentada pelo público A, A+ e B, da área médica e empresarial.",
    numeros: [
      { valor: "Público A, A+ e B", fonte: FONTE_KIT },
      { valor: "4 telas", fonte: FONTE_PLANILHA },
    ],
    foto: P + "cachacaria.jpg",
    fotoAlt: "Salão da Cachaçaria Água Doce",
  },
];

/* "Triunfo em numeros", na home. Todos do midia kit 2026. */
export const NUMEROS = [
  { n: "8 milhões", rotulo: "de impactos por mês nos painéis de LED" },
  { n: "90 mil", rotulo: "carros por dia no ponto de maior fluxo" },
  { n: "250 mil", rotulo: "pessoas por mês nos elevadores comerciais" },
  { n: "10 mil", rotulo: "alunos por dia nas academias" },
];

const k = (valor: string): Medida => ({ valor, fonte: FONTE_KIT });
const s = (valor: string): Medida => ({ valor, fonte: FONTE_PLANILHA });

const LED = { resolucao: "1920x1080", spot: "15 segundos", horario: null, orientacao: "horizontal" as const, telas: 1 };
const ELEV = { resolucao: "1080x1920", spot: "10 segundos", horario: null, orientacao: "vertical" as const };
// Uma tela por academia: informado pela Triunfo em 08/12/2026.
const ACAD = { resolucao: "1080x1920", spot: "15 segundos", orientacao: "vertical" as const, telas: 1, audienciaDia: null, audienciaMes: null, tamanho: null };

export const PONTOS: Ponto[] = [
  // ---------------- Painéis de LED ----------------
  { slug: "av-parana", nome: "Av. Paraná x Av. Colombo", formato: "paineis-de-led", endereco: "Av. Paraná, 1661", bairro: "Zona 07", lat: -23.41265, lng: -51.94338, foto: P + "av-parana.jpg", audienciaDia: k("90 mil carros por dia"), audienciaMes: k("2 milhões de carros por mês"), tamanho: s("20 m², 5 x 4 m"), ...LED },
  { slug: "av-mandacaru", nome: "Av. Mandacaru x Av. Colombo", formato: "paineis-de-led", endereco: "Av. Colombo, 7620", bairro: "Zona 06", lat: -23.41576, lng: -51.9549, foto: P + "av-mandacaru.jpg", audienciaDia: k("90 mil carros por dia"), audienciaMes: k("2 milhões de carros por mês"), tamanho: s("12 m², 4 x 3 m"), ...LED },
  { slug: "somaco", nome: "Somaco, Av. Brasil", formato: "paineis-de-led", endereco: "Praça José de Bonifácio, 121", bairro: "Centro", lat: -23.421139, lng: -51.947472, foto: P + "somaco.jpg", audienciaDia: k("35 mil carros por dia"), audienciaMes: k("1 milhão de carros por mês"), tamanho: s("6 m², 3 x 2 m"), ...LED },
  { slug: "shopping-cidade", nome: "Shopping Cidade, Av. Tuiuti", formato: "paineis-de-led", endereco: "Av. Tuiuti, 710", bairro: "Vila Nova", lat: -23.422817, lng: -51.908553, foto: P + "shopping-cidade.jpg", audienciaDia: k("25 mil carros por dia"), audienciaMes: k("750 mil carros por mês"), tamanho: { valor: "4 x 3 m, 12 m²", fonte: "Informado pela Triunfo em dezembro de 2026" }, ...LED },
  { slug: "parque-do-inga", nome: "Parque do Ingá", formato: "paineis-de-led", endereco: "R. Itapura, 581, esquina com Av. Laguna", bairro: "Zona 03", lat: -23.429806, lng: -51.926278, foto: P + "parque-do-inga.jpg", audienciaDia: k("21 mil carros por dia"), audienciaMes: k("630 mil carros por mês"), tamanho: s("18 m², 6 x 3 m"), ...LED },
  { slug: "av-nildo-ribeiro", nome: "Av. Nildo Ribeiro x Av. Guedner", formato: "paineis-de-led", endereco: "Av. Nildo Ribeiro da Rocha com Av. Guedner", bairro: null, lat: -23.453252, lng: -51.921304, foto: P + "av-nildo-ribeiro.jpg", audienciaDia: k("20 mil carros por dia"), audienciaMes: k("600 mil carros por mês"), tamanho: s("12 m², 4 x 3 m"), ...LED },
  { slug: "av-guaiapo", nome: "Av. Guaiapó x Av. dos Palmares", formato: "paineis-de-led", endereco: "Av. dos Palmares, 21", bairro: "Jardim Liberdade", lat: -23.417722, lng: -51.8975, foto: P + "av-guaiapo.jpg", audienciaDia: k("18 mil carros por dia"), audienciaMes: k("540 mil carros por mês"), tamanho: s("6 m², 3 x 2 m"), ...LED },
  { slug: "aabb", nome: "AABB", formato: "paineis-de-led", endereco: "R. Visconde de Nácar, 863", bairro: "Zona 04", lat: -23.435694, lng: -51.956278, foto: P + "aabb.jpg", audienciaDia: k("17 mil carros por dia"), audienciaMes: k("510 mil carros por mês"), tamanho: s("15 m², 5 x 3 m"), ...LED },

  // ---------------- Elevadores empresariais ----------------
  { slug: "le-monde", nome: "Edifício Le Monde", formato: "elevadores-empresariais", endereco: "Av. Carneiro Leão, 563", bairro: "Zona 01", lat: -23.41979, lng: -51.949209, foto: P + "le-monde.jpg", audienciaDia: k("5 mil pessoas por dia"), audienciaMes: null, tamanho: null, telas: 8, ...ELEV },
  { slug: "atrium", nome: "Centro Empresarial Átrium", formato: "elevadores-empresariais", endereco: "Av. Pedro Taques, 294", bairro: "Zona 10", lat: -23.418641, lng: -51.927116, foto: P + "atrium.jpg", audienciaDia: k("3 mil pessoas por dia"), audienciaMes: null, tamanho: null, telas: 8, ...ELEV },
  { slug: "z8", nome: "Centro Empresarial Z8", formato: "elevadores-empresariais", endereco: "Av. Gastão Vidigal, 634", bairro: "Zona 08", lat: -23.434696, lng: -51.904846, foto: P + "z8.jpg", audienciaDia: k("600 pessoas por dia"), audienciaMes: null, tamanho: null, telas: 2, ...ELEV },
  { slug: "tres-marias", nome: "Edifício Três Marias", formato: "elevadores-empresariais", endereco: "Av. Getúlio Vargas, 266", bairro: "Zona 01", lat: -23.421284, lng: -51.937997, foto: P + "tres-marias.jpg", audienciaDia: k("600 pessoas por dia"), audienciaMes: null, tamanho: null, telas: 2, ...ELEV },
  { slug: "atalaia", nome: "Edifício Atalaia", formato: "elevadores-empresariais", endereco: "R. Joubert de Carvalho, 623", bairro: "Zona 01", lat: -23.41996, lng: -51.938875, foto: P + "atalaia.jpg", audienciaDia: k("600 pessoas por dia"), audienciaMes: null, tamanho: null, telas: 2, ...ELEV },
  { slug: "guadalupe", nome: "Centro Médico Guadalupe", formato: "elevadores-empresariais", endereco: "Av. Dr. Luiz Teixeira Mendes, 1690", bairro: "Zona 05", lat: -23.435668, lng: -51.958898, foto: P + "guadalupe.jpg", audienciaDia: k("300 pessoas por dia"), audienciaMes: null, tamanho: null, telas: 1, ...ELEV },

  // ---------------- Elevador residencial ----------------
  { slug: "viva", nome: "Condomínio Vivá", formato: "elevador-residencial", endereco: "R. Mitsuzo Taguchi, 460", bairro: "Vila Nova", lat: -23.425947, lng: -51.904387, foto: P + "viva.jpg", audienciaDia: null, audienciaMes: null, tamanho: null, telas: 4, ...ELEV },

  // ---------------- Academias ----------------
  { slug: "360-club", nome: "Academia 360 Club", formato: "academias", endereco: "Av. Pedro Taques, 170", bairro: null, lat: -23.419833, lng: -51.927738, foto: P + "360-club.jpg", horario: "05h45 às 22h", ...ACAD },
  { slug: "amcf", nome: "AMCF", formato: "academias", endereco: "R. Evaristo da Veiga, 122", bairro: "Jardim Alvorada", lat: -23.416954, lng: -51.923091, foto: P + "amcf.jpg", horario: "06h às 21h", ...ACAD },
  { slug: "cems-gastao", nome: "CEMS, unidade Gastão", formato: "academias", endereco: "Av. Gastão Vidigal, 2711", bairro: null, lat: -23.451463, lng: -51.916026, foto: P + "cems-gastao.jpg", horario: "06h às 22h", ...ACAD },
  { slug: "cems-imperial", nome: "CEMS, unidade Imperial", formato: "academias", endereco: "Av. São Judas Tadeu, 510", bairro: null, lat: -23.394504, lng: -51.938893, foto: P + "cems-imperial.jpg", horario: "06h às 22h", ...ACAD },
  { slug: "coach", nome: "Coach Fitness", formato: "academias", endereco: "Av. Rio Branco, 643", bairro: null, lat: -23.427754, lng: -51.95495, foto: P + "coach.jpg", horario: "06h às 21h", ...ACAD },
  { slug: "estacao", nome: "Estação Sport Center", formato: "academias", endereco: "Av. Rio Branco, 155", bairro: null, lat: -23.42642, lng: -51.950337, foto: P + "estacao.jpg", horario: "05h30 às 22h", ...ACAD },
  { slug: "inga-pool", nome: "Ingá Pool", formato: "academias", endereco: "Praça Ari Barroso, 44", bairro: "Zona 05", lat: -23.432861, lng: -51.958722, foto: P + "inga-pool.jpg", horario: "06h às 21h", ...ACAD },
  { slug: "le-force", nome: "Le Force, Academia Park", formato: "academias", endereco: "Av. Pres. Juscelino K. de Oliveira, 341", bairro: null, lat: -23.432755, lng: -51.927577, foto: P + "le-force.jpg", horario: "06h às 22h", ...ACAD },
  { slug: "one-more", nome: "One More", formato: "academias", endereco: "Av. Cerro Azul, 785", bairro: "Zona 02", lat: -23.434177, lng: -51.934713, foto: P + "one-more.jpg", horario: "06h às 22h", ...ACAD },
  { slug: "sky-fit", nome: "Sky Fit", formato: "academias", endereco: "Av. Guaiapó, 300", bairro: null, lat: -23.41746, lng: -51.897719, foto: P + "sky-fit.jpg", horario: "05h às 23h", ...ACAD },
  { slug: "platao", nome: "Colégio Platão", formato: "academias", endereco: "Av. Carneiro Leão, 705", bairro: "Zona 04", lat: -23.4202238, lng: -51.9504795, foto: P + "platao.jpg", horario: null, ...ACAD, observacao: "Estação Acqua instalada no colégio." },

  // ---------------- ACIM ----------------
  { slug: "acim-recepcao", nome: "ACIM, TV corporativa da recepção", formato: "acim", endereco: "R. Ver. Basílio Sautchuk, 388", bairro: "Zona 01", lat: -23.421929, lng: -51.941503, foto: P + "acim-recepcao.jpg", audienciaDia: null, audienciaMes: k("6.500 pessoas por mês na ACIM"), tamanho: { valor: "TV de 75 polegadas", fonte: FONTE_KIT }, telas: 1, resolucao: "1920x1080", spot: "15 segundos", horario: null, orientacao: "horizontal" },
  { slug: "acim-totens", nome: "ACIM, totens do 1º e 2º andar", formato: "acim", endereco: "R. Ver. Basílio Sautchuk, 388", bairro: "Zona 01", lat: -23.42205, lng: -51.94162, foto: P + "acim-totem.jpg", audienciaDia: null, audienciaMes: k("6.500 pessoas por mês na ACIM"), tamanho: { valor: "Telas de 65 polegadas", fonte: FONTE_KIT }, telas: 2, resolucao: "1080x1920", spot: "15 segundos", horario: null, orientacao: "vertical" },
  { slug: "acim-elevadores", nome: "ACIM, telas nos elevadores", formato: "acim", endereco: "R. Ver. Basílio Sautchuk, 388", bairro: "Zona 01", lat: -23.42181, lng: -51.94138, foto: P + "acim-elevador.jpg", audienciaDia: null, audienciaMes: k("6.500 pessoas por mês na ACIM"), tamanho: null, telas: 2, resolucao: "1080x1920", spot: "10 segundos", horario: null, orientacao: "vertical" },

  // ---------------- Restaurante ----------------
  { slug: "cachacaria-agua-doce", nome: "Cachaçaria Água Doce", formato: "restaurante", endereco: "Av. Dr. Luiz Teixeira Mendes, 1550", bairro: "Zona 04", lat: -23.435351, lng: -51.957335, foto: P + "cachacaria.jpg", audienciaDia: null, audienciaMes: null, tamanho: null, telas: 4, resolucao: "1920x1080", spot: "15 segundos", horario: null, orientacao: "horizontal", observacao: "Público A, A+ e B, área médica e empresarial." },
];

/* foto: um painel da propria rede, para o cartao; a materia nao diz em qual ponto a campanha rodou. */
export type Case = { cliente: string; titulo: string; formato: FormatoSlug; periodo: string; resumo: string; imprensa: string | null; foto: string; fotoAlt: string };

export const CASES: Case[] = [
  {
    cliente: "TEDx Maringá",
    titulo: "A 9ª edição do TEDx Maringá ampliou a divulgação nos painéis de LED.",
    formato: "paineis-de-led",
    foto: P + "av-parana.jpg",
    fotoAlt: "Painel de LED da Triunfo na Av. Paraná",
    periodo: "Junho de 2026",
    resumo: "Campanha do evento veiculada na rede de painéis de LED da Triunfo, noticiada pela imprensa local.",
    imprensa: "https://maringapost.com.br/2026/06/08/tedx-maringa-amplia-divulgacao-da-9a-edicao-com-campanha-nos-paineis-de-led-da-triunfo-ooh/",
  },
  {
    cliente: "Open Winter",
    titulo: "O Open Winter anunciou a última edição nos painéis de LED da Triunfo.",
    formato: "paineis-de-led",
    foto: P + "somaco.jpg",
    fotoAlt: "Painel de LED da Triunfo na Av. Brasil, na Somaco",
    periodo: "Setembro de 2026",
    resumo: "Campanha de evento veiculada nos painéis de LED da Triunfo em Maringá.",
    imprensa: "https://maringapost.com.br/2026/09/11/open-winter-toma-conta-da-paisagem-urbana-de-maringa-antes-da-ultima-edicao/",
  },
  {
    cliente: "Calçados Franca e Fila",
    titulo: "A Calçados Franca usou os painéis de LED em campanhas sazonais e fez uma ação com a marca Fila nas telas das academias.",
    formato: "academias",
    foto: P + "platao.jpg",
    fotoAlt: "Estação Acqua com tela, no Colégio Platão",
    periodo: "Campanhas sazonais",
    resumo: "A Calçados Franca usa os painéis de LED em campanhas sazonais e levou uma ação da Fila para as telas das academias da rede.",
    imprensa: null,
  },
];

/* Perguntas frequentes: so o que as fontes da propria Triunfo sustentam. */
export const FAQ = [
  {
    p: "Quanto custa anunciar?",
    r: "Não há tabela fixa. Os planos são personalizados conforme o objetivo e o orçamento do anunciante. Solicite uma proposta pela página de contato ou pelo WhatsApp.",
  },
  {
    p: "Onde ficam os pontos?",
    r: "Todos ficam em Maringá. O mapa da página Pontos mostra cada ponto com foto, endereço e audiência.",
  },
  {
    p: "Quantas pessoas ou veículos são impactados?",
    r: "Cada ponto traz a audiência na ficha. O ponto de maior fluxo recebe 90 mil carros por dia. Os números são do Mídia Kit Triunfo 2026.",
  },
  {
    p: "Qual formato é o mais indicado?",
    r: "Depende do objetivo da campanha. Os painéis de LED dão cobertura nas avenidas. Os elevadores, as academias, o restaurante e a ACIM segmentam por localização e perfil de público. A equipe comercial monta o plano com você.",
  },
  {
    p: "Quanto tempo o anúncio fica na tela?",
    r: "O spot tem 15 segundos nos painéis de LED, nas academias, na TV e nos totens da ACIM e no restaurante. Nas telas de elevador o spot tem 10 segundos.",
  },
  {
    p: "Em que formato envio a arte?",
    r: "Os painéis de LED, a TV da recepção da ACIM e o restaurante usam 1920 x 1080, na horizontal. Os elevadores, os totens e as academias usam 1080 x 1920, na vertical.",
  },
];

export const formatoPorSlug = (slug: string) => FORMATOS.find((f) => f.slug === slug);
export const pontosDoFormato = (slug: string) => PONTOS.filter((p) => p.formato === slug);
export const pontoPorSlug = (slug: string) => PONTOS.find((p) => p.slug === slug);

/** "90 mil carros por dia" vira numero grande ("90 mil") e o resto da frase. */
export function partirMedida(valor: string) {
  const m = valor.match(/^([\d.,]+(?:\s(?:mil|milhões|milhão))?)\s(.*)$/);
  return m ? { n: m[1], resto: m[2] } : null;
}

/** Distancia em km entre dois pontos, para "pontos perto deste". */
export function distanciaKm(a: Ponto, b: Ponto) {
  if (a.lat == null || a.lng == null || b.lat == null || b.lng == null) return Infinity;
  const r = (x: number) => (x * Math.PI) / 180;
  const dLat = r(b.lat - a.lat);
  const dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** WhatsApp ja levando o contexto de onde a pessoa veio. */
export function whatsappLink(contexto?: string) {
  const texto = contexto
    ? `Olá! Vi no site da Triunfo e quero saber disponibilidade e valores: ${contexto}.`
    : "Olá! Vi no site da Triunfo e quero anunciar.";
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;
}
