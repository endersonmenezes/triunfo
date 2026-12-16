# CI, testes e CD para GitHub Pages

## Objetivo

Impedir que alterações quebrem tipos, build, páginas estáticas ou rotas e publicar automaticamente o build validado em `https://triunfoooh.com.br` quando a `main` receber alterações.

## Restrições

- Continuar na `main` local existente, com npm, Node.js 25.1.0 e o lockfile atual.
- Usar somente GitHub Actions hospedados e o runner de testes nativo do Node, sem adicionar dependências de teste.
- Preservar as rotas, os assets e os metadados voltados ao domínio na raiz.
- Executar os mesmos quality gates localmente, no CI e antes do deploy.
- Não fazer commit, push ou alteração de DNS como parte desta implementação.

## Abordagens consideradas

1. **Node `node:test` + workflows separados (escolhida):** testa artefatos e HTTP sem dependências novas; CI de PR e CD da `main` têm responsabilidades claras e compartilham os mesmos comandos npm.
2. **Playwright + workflow único reutilizado:** permitiria testes de navegador mais amplos, mas adicionaria navegadores, dependências e tempo de execução sem necessidade demonstrada para este site estático.
3. **URL padrão `endersonmenezes.github.io/triunfo/`:** evitaria configurar DNS, mas exigiria adaptar base de rotas, imagens e metadados ao subdiretório.
4. **Domínio `triunfoooh.com.br` (escolhido):** preserva o comportamento atual do site; requer `CNAME` no artefato e configuração posterior do DNS no provedor do domínio.

## Quality gates e testes

- Adicionar `npm test`, que gera `dist/` e executa testes com `node:test`.
- Incluir `npm test` em `npm run verify`, mantendo `typecheck` e `npm audit` no mesmo fluxo.
- Validar que toda URL de `public/sitemap.xml` possui seu `index.html` em `dist/`.
- Validar que os HTMLs gerados referenciam o aplicativo e que seus assets versionados existem.
- Validar `404.html`, a rota legada `/anunciar/` e o arquivo `CNAME` com `triunfoooh.com.br`.
- Servir o build pelo Vite Preview e exigir HTTP 200 e HTML do aplicativo para todas as URLs do sitemap e rotas adicionais.

## CI de pull requests

Criar `.github/workflows/ci.yml`, acionado por `pull_request` para `main` e manualmente. O job usa Ubuntu, checkout, Node pelo `.nvmrc`, cache npm, `npm ci`, TypeScript, testes e auditoria. Permissões são somente de leitura; execuções repetidas do mesmo PR cancelam a anterior.

## CD do GitHub Pages

Criar `.github/workflows/cd.yml`, acionado por push na `main` e manualmente. O primeiro job executa `npm ci` e `npm run verify`, configura o Pages e envia `dist/` como artefato. O segundo, dependente do primeiro, usa o ambiente `github-pages` e publica o artefato.

O workflow terá somente as permissões necessárias (`contents: read`, `pages: write` e `id-token: write`), concorrência `pages` sem cancelar um deploy em andamento e actions oficiais fixadas por SHA de commit.

Adicionar `public/CNAME` contendo `triunfoooh.com.br`.

## Configuração remota e documentação

Após validar os arquivos, alterar a origem do Pages de `legacy` para `workflow`, salvar `triunfoooh.com.br` como domínio personalizado pela API do GitHub e garantir que a `main` esteja autorizada no ambiente `github-pages`. Essas mudanças preparam o próximo deploy, mas o deploy em si só ocorrerá quando os workflows forem enviados ao repositório ou executados manualmente após o push.

Atualizar README com os gatilhos, quality gates, publicação, necessidade de habilitar o ambiente e os quatro registros A do domínio para os IPs oficiais do GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.

## Verificação

Executar instalação limpa, testes, `make verify`, validação sintática dos workflows e revisão independente. Conferir a configuração remota do Pages após o ajuste. A execução real dos workflows no GitHub depende de push e será reportada como pendente até que possa ser observada.
