.DEFAULT_GOAL := help
NPM ?= npm

.PHONY: help setup dev build preview typecheck check audit verify clean

help: ## Mostra os comandos disponíveis
	@printf '%s\n' \
		'Comandos disponíveis:' \
		'  make setup      Instala as dependências com npm ci' \
		'  make dev        Inicia o servidor de desenvolvimento' \
		'  make build      Gera o site estático em dist/' \
		'  make preview    Serve o build localmente' \
		'  make typecheck  Verifica os tipos TypeScript' \
		'  make check      Verifica tipos e gera o build' \
		'  make audit      Audita as dependências' \
		'  make verify     Executa tipos, testes, build e auditoria' \
		'  make clean      Remove dist/'

setup: ## Instala as dependências de forma reproduzível
	$(NPM) ci

dev: ## Inicia o servidor de desenvolvimento
	$(NPM) run dev

build: ## Gera o site estático em dist/
	$(NPM) run build

preview: ## Serve o build localmente
	$(NPM) run preview

typecheck: ## Verifica os tipos TypeScript
	$(NPM) run typecheck

check: ## Verifica tipos e gera o build
	$(NPM) run check

audit: ## Audita as dependências
	$(NPM) audit

verify: ## Executa todas as verificações
	$(NPM) run verify

clean: ## Remove os arquivos gerados
	rm -rf dist
