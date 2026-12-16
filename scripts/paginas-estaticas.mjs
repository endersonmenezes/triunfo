// Roda depois do "vite build". Copia o index.html para a pasta de cada pagina
// (formatos/academias/index.html, pontos/platao/index.html...) e cria o 404.html.
// Assim os links funcionam em qualquer servidor estatico, mesmo sem regra de
// reescrita. Os enderecos saem da lista de formatos e pontos em src/data/triunfo.ts.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const dados = readFileSync("src/data/triunfo.ts", "utf8");
const formatos = [...dados.matchAll(/^\s+slug: "([a-z0-9-]+)",$/gm)].map((m) => m[1]);
const pontos = [...dados.matchAll(/\{ slug: "([a-z0-9-]+)", nome:/g)].map((m) => m[1]);

const rotas = [
  "formatos", "pontos", "anunciantes", "anunciantes/medidas", "anunciantes/perguntas",
  "anunciar", "cases", "sobre", "contato",
  ...formatos.map((s) => `formatos/${s}`),
  ...pontos.map((s) => `pontos/${s}`),
];

const html = readFileSync("dist/index.html", "utf8");
for (const r of rotas) {
  mkdirSync(`dist/${r}`, { recursive: true });
  writeFileSync(`dist/${r}/index.html`, html);
}
writeFileSync("dist/404.html", html);
console.log(`paginas-estaticas: ${rotas.length} paginas e 404.html`);
