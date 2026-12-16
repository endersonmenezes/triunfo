# CI, testes e GitHub Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar quality gates para pull requests e publicar automaticamente o site validado em `https://triunfoooh.com.br` via GitHub Pages.

**Architecture:** Um script npm executa build e testes nativos de artefatos/HTTP, compartilhado entre desenvolvimento, CI e CD. Dois workflows separam validação de PR e publicação da `main`; o Pages remoto usa GitHub Actions e domínio personalizado.

**Tech Stack:** Node.js 25.1.0, `node:test`, npm 11.19.0, GitHub Actions, GitHub Pages, Vite 6.

**Spec:** `docs/superpowers/specs/2026-12-16-ci-cd-github-pages-design.md`

## Global Constraints

- Continuar na `main` local, sem adicionar dependências de teste.
- Preservar rotas, assets e metadados do domínio na raiz.
- Executar TypeScript, testes, build e auditoria antes de qualquer deploy.
- Não fazer commit, push ou alteração de DNS.

## Review Focus

- URL adicionada ao sitemap sem página gerada deve falhar; Task 1, passos 1–3.
- HTML com asset versionado ausente deve falhar; Task 1, passos 1–3.
- Preview indisponível ou resposta diferente de 200 deve interromper os testes; Task 1, passos 1 e 3.
- PR de fork deve ter somente leitura e nenhuma permissão de deploy; Task 2, passos 1–2, e revisão final.
- Deploys simultâneos não devem se cancelar e somente `main`/execução manual podem publicar; Task 2, passo 3, e revisão final.
- Domínio sem DNS não deve ser apresentado como site já disponível; Task 3, passos 3–4.

---

### Task 1: Testes de build e rotas

**Files:**
- Create: `tests/site.test.mjs`
- Create: `public/CNAME`
- Modify: `package.json`

**Interfaces:**
- Consumes: `public/sitemap.xml`, `dist/`, `node_modules/vite/bin/vite.js` e Node `fetch`.
- Produces: `npm test` (`npm run build && node --test tests/*.test.mjs`) e `npm run verify` incluindo os testes.

- [ ] **Step 1: Escrever os testes antes do CNAME e dos scripts**

Criar testes nomeados para: todas as URLs do sitemap terem `dist/<rota>/index.html`; HTML conter `<div id="root"></div>` e assets existentes; `404.html`, `/anunciar/` e `dist/CNAME` existirem, com domínio `triunfoooh.com.br`; e todas as rotas mais `/404.html` responderem HTTP 200 no Vite Preview. Usar `before`/`after` do `node:test`, porta `4173` com `strictPort` e encerrar o processo filho ao final.

- [ ] **Step 2: Assistir ao teste falhar pelo requisito ausente**

Run: `npm run build && node --test tests/*.test.mjs`
Expected: FAIL especificamente porque `dist/CNAME` ainda não existe; os demais resultados identificam qualquer falha adicional que precise ser distinguida.

- [ ] **Step 3: Implementar o mínimo e integrar ao npm**

Criar `public/CNAME` com `triunfoooh.com.br`, adicionar `test: npm run build && node --test tests/*.test.mjs` e alterar `verify` para `npm run typecheck && npm test && npm audit`.

- [ ] **Step 4: Confirmar os testes e a suíte completa**

Run: `npm test && npm run verify`
Expected: todos os testes passam, o preview é encerrado e a auditoria retorna zero vulnerabilidades.

### Task 2: Workflows e documentação

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `.github/workflows/cd.yml`
- Modify: `README.md`
- Modify: `Makefile` e sua ajuda, se a descrição de `verify` precisar refletir os testes.

**Interfaces:**
- Consumes: `npm ci`, `npm run typecheck`, `npm test`, `npm audit`, `npm run verify` e `dist/`.
- Produces: CI para PRs e CD para `main`, ambos usando Node pelo `.nvmrc` e cache npm.

- [ ] **Step 1: Verificar a ausência dos workflows**

Run: `actionlint .github/workflows/ci.yml .github/workflows/cd.yml`
Expected: FAIL porque os dois arquivos ainda não existem.

- [ ] **Step 2: Criar o CI de pull requests**

Configurar `pull_request.branches: [main]` e `workflow_dispatch`, `permissions.contents: read`, timeout de 10 minutos e concorrência por workflow/PR com cancelamento. Usar `actions/checkout@11d5960a326750d5838078e36cf38b85af677262` e `actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020`, seguidos de `npm ci`, `npm run typecheck`, `npm test` e `npm audit` em passos separados.

- [ ] **Step 3: Criar o CD do Pages**

Configurar `push.branches: [main]` e `workflow_dispatch`, permissões `contents: read`, `pages: write` e `id-token: write`, concorrência `pages` com `cancel-in-progress: false`. O job `build` executa verificação completa e usa checkout/setup-node dos mesmos SHAs, `actions/configure-pages@983d7736d9b0ae728b81ab479565c72886d7745b` e `actions/upload-pages-artifact@56afc609e74202658d3ffba0e8f6dda462b719fa` com `path: dist`. O job `deploy` depende de `build`, usa o ambiente `github-pages`, expõe `page_url` e chama `actions/deploy-pages@d6db90164ac5ed86f2b6aed7e0febac5b3c0c03e`.

- [ ] **Step 4: Documentar operação e DNS**

Atualizar README com testes, gatilhos, quality gates, jobs do CD, ambiente `github-pages` e os quatro registros A de `triunfoooh.com.br`, com link para a documentação oficial do GitHub Pages. Registrar que o deploy ocorre após push na `main`.

- [ ] **Step 5: Validar sintaxe e correspondência dos comandos**

Run: `actionlint .github/workflows/ci.yml .github/workflows/cd.yml && make verify`
Expected: actionlint sem achados e quality gates verdes.

### Task 3: Configuração remota e validação final

**Files:**
- Verify: `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `tests/site.test.mjs`, `public/CNAME`, `package.json`, `README.md`
- Remote: configuração de Pages e ambiente `github-pages` em `endersonmenezes/triunfo`

**Interfaces:**
- Consumes: workflows validados e aprovação explícita para configurar Pages com Actions e `triunfoooh.com.br`.
- Produces: Pages em `build_type=workflow`, CNAME remoto e permissão de deploy da `main`.

- [ ] **Step 1: Configurar a origem e o domínio do Pages**

Run: `gh api -X PUT repos/endersonmenezes/triunfo/pages -f build_type=workflow -f cname=triunfoooh.com.br`
Expected: resposta confirma `build_type=workflow` e `cname=triunfoooh.com.br`.

- [ ] **Step 2: Autorizar a main no ambiente de deploy**

Consultar as deployment branch policies; se `main` estiver ausente, criar com `gh api -X POST repos/endersonmenezes/triunfo/environments/github-pages/deployment-branch-policies -f name=main`.
Expected: a listagem contém `main` e somente esse branch personalizado necessário.

- [ ] **Step 3: Repetir a verificação completa da entrega**

Run: `make setup && make verify && actionlint .github/workflows/*.yml && git diff --check`
Expected: instalação reproduzível, testes/build/auditoria verdes, workflows válidos e nenhum erro de whitespace.

- [ ] **Step 4: Conferir o estado remoto e os limites restantes**

Run: `gh api repos/endersonmenezes/triunfo/pages && dig triunfoooh.com.br A +noall +answer && git status --short`
Expected: Pages em Actions com o domínio correto; o DNS ainda sem os quatro registros é documentado como pendência externa; nenhum artefato de teste entra no diff.
