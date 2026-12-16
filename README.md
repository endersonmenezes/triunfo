# Site Triunfo OOH

Site institucional da Triunfo OOH ([triunfoooh.com.br](https://triunfoooh.com.br)), feito pela Over Performance.

Site estático em Vite 6, React 19, React Router 7, Tailwind 4 e Leaflet. Não tem backend nem banco de dados. O formulário de contato abre o WhatsApp da Triunfo.

## Pré-requisitos

- Node.js 25.1.0 ou superior, registrado em `.nvmrc` e em `engines` no `package.json`.
- npm 11.19.0 ou superior.
- GNU Make para usar os atalhos; todos também têm equivalente em npm.

Com [nvm](https://github.com/nvm-sh/nvm), `nvm use` seleciona a versão do `.nvmrc`.

## Início rápido

```bash
nvm use
make setup
make dev
```

`make setup` executa `npm ci`, que recria `node_modules/` a partir das versões exatas do `package-lock.json`.

Sem Make:

```bash
npm ci
npm run dev
```

## Comandos

| Atalho | Equivalente | Finalidade |
| --- | --- | --- |
| `make help` | — | Lista os atalhos disponíveis. |
| `make setup` | `npm ci` | Instala as dependências de forma reproduzível. |
| `make dev` | `npm run dev` | Inicia o servidor de desenvolvimento. |
| `make build` | `npm run build` | Gera o site estático em `dist/`. |
| `make preview` | `npm run preview` | Serve o build localmente. |
| `make typecheck` | `npm run typecheck` | Verifica os tipos TypeScript. |
| `make check` | `npm run check` | Verifica tipos e gera o build. |
| `make audit` | `npm audit` | Audita as dependências. |
| `make verify` | `npm run verify` | Executa TypeScript, testes de build/rotas e auditoria. |
| `make clean` | `rm -rf dist` | Remove os arquivos gerados. |

Antes de publicar ou enviar alterações, execute:

```bash
make verify
```

O comando retorna erro se a verificação de tipos, os testes, o build ou a auditoria falhar.

## Testes

```bash
npm test
```

O comando gera `dist/` e usa o runner nativo do Node para verificar:

- uma página estática para cada URL de `public/sitemap.xml`;
- o aplicativo e todos os assets referenciados nos HTMLs;
- `404.html`, `/anunciar/` e o domínio em `CNAME`;
- HTTP 200 e o aplicativo em todas as rotas, servidas pelo Vite Preview.

## CI de pull requests

`.github/workflows/ci.yml` executa em PRs para `main` e também manualmente. O quality gate instala as dependências com `npm ci` e separa as etapas de TypeScript, testes e auditoria. Novos commits no mesmo PR cancelam a execução anterior.

Para exigir esse resultado antes do merge, adicione o job `Quality gate` como verificação obrigatória na proteção da branch `main`.

## CD para GitHub Pages

`.github/workflows/cd.yml` executa após push na `main` e também manualmente. O job `build` roda `npm run verify`, configura o Pages e envia `dist/`; o job `deploy` publica o artefato no ambiente `github-pages`. Um deploy em andamento não é cancelado por outro.

No repositório, o Pages usa **GitHub Actions** como origem, `triunfoooh.com.br` como domínio personalizado e a `main` como branch autorizada no ambiente `github-pages`.

Para concluir o primeiro deploy, envie os workflows à `main` e acompanhe a execução de **Deploy GitHub Pages** em **Actions**. O domínio só ficará acessível depois da configuração e propagação do DNS descritas abaixo. Após a emissão do certificado, ative **Enforce HTTPS** nas configurações do Pages.

### DNS do domínio

No provedor de `triunfoooh.com.br`, crie quatro registros A para o domínio raiz (`@`):

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

São os endereços oficiais do [GitHub Pages para domínios raiz](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). A propagação pode levar até 24 horas. Confira com:

```bash
dig triunfoooh.com.br A +noall +answer
```

## Dependências

`package.json` declara as faixas aceitas e `package-lock.json` fixa a árvore completa. Use `npm ci` em instalações novas e integrações automatizadas; use `npm install` ao alterar dependências intencionalmente. Sempre revise e envie os dois arquivos juntos.

Para uma atualização compatível com as faixas declaradas:

```bash
npm update --save
make verify
```

## Build

O `npm run build` roda o Vite e depois o `scripts/paginas-estaticas.mjs`. O script copia o `index.html` para a pasta de cada página (`formatos/academias/`, `pontos/platao/` etc.) e cria o `404.html`. Assim, os links funcionam em servidores estáticos mesmo sem regra de reescrita.

## Publicação manual alternativa

Copie o conteúdo de `dist/` para a raiz do domínio. O site precisa ficar na raiz.

- Apache: o `.htaccess` já vai junto em `dist/`.
- Nginx: `location / { try_files $uri $uri/ /index.html; }`.
- Cache: `/assets` tem nomes com hash e pode ter cache longo; o `index.html` fica sem cache.

## Onde mexer

- `src/data/triunfo.ts`: formatos, pontos (endereço, coordenada, audiência, tamanho e telas), cases e perguntas.
  Regra do arquivo: número só entra com fonte da Triunfo. Sem dado, o campo fica `null` e o site não mostra.
- `src/pages/triunfo/`: uma página por rota (`home`, `formatos`, `formato`, `pontos`, `ponto`, `anunciar`, `cases`, `sobre` e `contato`).
- `src/components/triunfo/`: topo, rodapé, mapa, cartão de ponto e seleção de pontos.
- `public/triunfo/`: logo, fotos dos pontos e vídeo da home.
- Ponto novo: entra em `PONTOS` no `triunfo.ts` com a foto em `public/triunfo/pontos/`.
  O mapa, a lista, a página do ponto e a pasta estática saem sozinhos; falta só incluir o endereço no `public/sitemap.xml`.
- Página nova: inclua a rota no `src/App.tsx`, no `scripts/paginas-estaticas.mjs` e no `public/sitemap.xml`.
