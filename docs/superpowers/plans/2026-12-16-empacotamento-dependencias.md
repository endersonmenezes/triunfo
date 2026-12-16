# Empacotamento e dependências Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Padronizar os comandos do site, atualizar dependências de forma compatível e documentar um fluxo reproduzível de desenvolvimento e publicação.

**Architecture:** npm e `package-lock.json` continuam como fonte de verdade das dependências. Os scripts npm executam as ferramentas do projeto, enquanto o Makefile oferece uma interface curta e consistente para esses mesmos scripts.

**Tech Stack:** Node.js 25.1.0, npm 11.19.0, GNU Make 3.81+, Vite 6, React 19, TypeScript 5.

**Spec:** `docs/superpowers/specs/2026-12-16-empacotamento-dependencias-design.md`

## Global Constraints

- Manter as versões principais atuais de React, React Router, Vite, Tailwind e TypeScript.
- Preservar npm e o lockfile v3, sem adicionar dependências para automação ou testes.
- Não alterar conteúdo, visual ou rotas do site.
- Executar as mudanças diretamente na `main` local já existente.

## Review Focus

- Uma cópia sem `node_modules` deve ser preparada somente com o lockfile; Task 1, passo 4, e Task 3, passo 1.
- O Make 3.81 do macOS deve executar todos os alvos sem recursos de versões recentes; Task 2, passo 3.
- Uma falha de tipos, build ou auditoria deve interromper a verificação com status diferente de zero; Task 3, passo 2.
- Todas as rotas estáticas devem continuar sendo geradas após a atualização; Task 3, passos 2 e 3.
- O fluxo alternativo com npm deve produzir os mesmos resultados dos atalhos Make; Task 2, passo 4, e Task 3, passo 2.

---

### Task 1: Manifesto, runtime e lockfile

**Files:**
- Create: `.nvmrc`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: as faixas de dependências e os scripts npm já existentes.
- Produces: `npm run typecheck`, `npm run check` e `npm run verify`, além do runtime registrado em `.nvmrc`.

- [ ] **Step 1: Registrar o runtime confirmado no ambiente**

Definir `.nvmrc` como `25.1.0` e declarar em `package.json` `engines.node` como `>=25.1.0` e `engines.npm` como `>=11.19.0`.

- [ ] **Step 2: Completar os scripts de verificação**

Adicionar `typecheck: tsc --noEmit`, `check: npm run typecheck && npm run build` e `verify: npm run check && npm audit`, preservando os scripts existentes e a geração das páginas estáticas.

- [ ] **Step 3: Instalar a baseline e atualizar dentro dos majors atuais**

Executar `npm ci` seguido de `npm update --save`. Se ainda houver avisos com correção compatível, executar `npm audit fix` e revisar o diff para impedir mudanças de major.

- [ ] **Step 4: Verificar a árvore e o manifesto atualizados**

Run: `npm ls --depth=0 && npm exec -- tsc --noEmit`
Expected: árvore válida, versões resolvidas e TypeScript sem erros.

### Task 2: Interface Make e documentação

**Files:**
- Create: `Makefile`
- Modify: `README.md`

**Interfaces:**
- Consumes: `npm ci`, `npm run dev`, `npm run build`, `npm run preview`, `npm run typecheck`, `npm run check`, `npm run verify` e `npm audit`.
- Produces: alvos `help`, `setup`, `dev`, `build`, `preview`, `typecheck`, `check`, `audit`, `verify` e `clean`.

- [ ] **Step 1: Criar os atalhos Make**

Definir `help` como alvo padrão, marcar todos os comandos como `.PHONY`, permitir sobrescrever o executável com `NPM ?= npm` e fazer cada alvo chamar seu equivalente npm. `clean` remove somente `dist/`; `verify` executa `npm run verify`.

- [ ] **Step 2: Reescrever as instruções operacionais**

Documentar pré-requisitos, início rápido, descrição de cada alvo, equivalentes npm, finalidade do lockfile, build estático, publicação e locais de manutenção já existentes no README.

- [ ] **Step 3: Exercitar a interface no Make disponível**

Run: `make help && make typecheck`
Expected: ajuda legível no GNU Make 3.81 e verificação de tipos concluída sem erro.

- [ ] **Step 4: Conferir a correspondência entre documentação e comandos**

Run: `make -n setup dev build preview typecheck check audit verify clean`
Expected: todos os alvos existem e exibem os comandos npm documentados, sem executar a limpeza ou reiniciar serviços.

### Task 3: Verificação completa da entrega

**Files:**
- Verify: `.nvmrc`, `Makefile`, `README.md`, `package.json`, `package-lock.json`
- Verify: `dist/` e as páginas estáticas geradas

**Interfaces:**
- Consumes: todos os comandos produzidos nas Tasks 1 e 2.
- Produces: uma instalação limpa e um build verificado, prontos para publicação manual.

- [ ] **Step 1: Validar a instalação reproduzível do zero**

Run: `make setup`
Expected: `npm ci` termina sem erros usando apenas `package.json` e `package-lock.json`.

- [ ] **Step 2: Executar todas as verificações estáticas e de segurança**

Run: `make verify`
Expected: TypeScript sem erros, Vite e páginas estáticas gerados com sucesso, e `npm audit` sem vulnerabilidades; qualquer falha deve interromper o comando.

- [ ] **Step 3: Testar o build real no preview**

Iniciar `npm run preview -- --host 127.0.0.1` em segundo plano e requisitar `/`, `/formatos/academias/`, `/pontos/platao/`, `/contato/` e `/404.html`.
Expected: respostas HTTP 200 com HTML do aplicativo; encerrar o processo de preview ao final.

- [ ] **Step 4: Revisar o resultado e a higiene do diretório**

Run: `git diff --check && git status --short && git diff -- .nvmrc Makefile README.md package.json`
Expected: nenhum erro de whitespace; somente arquivos pretendidos aparecem como alterações, com `dist/` e `node_modules/` ignorados.
