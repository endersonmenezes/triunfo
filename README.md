# Site Triunfo OOH

Site institucional da Triunfo OOH (triunfoooh.com.br), feito pela Over Performance.

Site estático em Vite, React 19, React Router 7, Tailwind 4 e Leaflet (mapa).
Não tem backend nem banco de dados. O formulário de contato abre o WhatsApp da Triunfo.

## Rodar e gerar

```bash
npm ci
npm run dev      # servidor local
npm run build    # gera a pasta dist/
```

O `npm run build` roda o Vite e depois o `scripts/paginas-estaticas.mjs`, que copia o
`index.html` para a pasta de cada página (`formatos/academias/`, `pontos/platao/`...) e cria
o `404.html`. Assim os links funcionam em qualquer servidor estático, mesmo sem regra de reescrita.

## Publicar

Copiar o conteúdo de `dist/` para a raiz do domínio. O site precisa ficar na raiz.

- Apache: o `.htaccess` já vai junto em `dist/`.
- Nginx: `location / { try_files $uri $uri/ /index.html; }`
- Cache: `/assets` tem nome com hash e pode ter cache longo; o `index.html` fica sem cache.

## Onde mexer

- `src/data/triunfo.ts`: formatos, pontos (endereço, coordenada, audiência, tamanho, telas), cases e perguntas.
  Regra do arquivo: número só entra com fonte da Triunfo. Sem dado, o campo fica `null` e o site não mostra.
- `src/pages/triunfo/`: uma página por rota (`home`, `formatos`, `formato`, `pontos`, `ponto`, `anunciar`, `cases`, `sobre`, `contato`).
- `src/components/triunfo/`: topo, rodapé, mapa, cartão de ponto e seleção de pontos.
- `public/triunfo/`: logo, fotos dos pontos e vídeo da home.
- Ponto novo: entra em `PONTOS` no `triunfo.ts` com a foto em `public/triunfo/pontos/`.
  O mapa, a lista, a página do ponto e a pasta estática saem sozinhos; falta só incluir o endereço no
  `public/sitemap.xml`. Página nova: incluir a rota no `src/App.tsx`, no `scripts/paginas-estaticas.mjs`
  e no `public/sitemap.xml`.
