# Revisão de empacotamento e dependências

## Objetivo

Padronizar a instalação e os comandos do site Triunfo, corrigir vulnerabilidades compatíveis com a stack atual e documentar um fluxo reproduzível para desenvolvimento, validação e publicação.

## Escopo e restrições

- Trabalhar diretamente na branch `main` local, preservando npm e o lockfile v3.
- Manter as versões principais atuais de React, React Router, Vite, Tailwind e TypeScript.
- Aplicar atualizações compatíveis, inclusive de dependências transitivas, e verificar o resultado do `npm audit`.
- Não alterar o conteúdo, o visual ou as rotas do site.
- Não introduzir um framework de testes ou novas dependências apenas para automação.

## Abordagens consideradas

1. **Atualização compatível e segura (escolhida):** mantém os majors, resolve os avisos de segurança com menor risco e adiciona automação e documentação.
2. **Atualização completa de majors:** levaria Vite, plugins e demais pacotes às últimas majors, com maior possibilidade de ajustes no código e na configuração.
3. **Somente automação:** limitaria o trabalho a Makefile, scripts e README, deixando as vulnerabilidades conhecidas no lockfile.

## Solução aprovada

- Criar um `Makefile` como interface única para instalação reproduzível, desenvolvimento, verificação de tipos, build, preview, auditoria e limpeza.
- Completar os scripts npm necessários para que cada alvo do Make apenas encaminhe para o npm.
- Registrar a versão de Node usada no desenvolvimento e declarar requisitos de runtime no manifesto.
- Atualizar dependências dentro das faixas compatíveis e regenerar o `package-lock.json` pelo npm.
- Revisar o README com pré-requisitos, comandos Make e npm, estrutura do projeto, build estático e publicação.
- Validar com instalação limpa, verificação de tipos, build, auditoria, inspeção dos arquivos estáticos e teste real das rotas no preview.

## Decisões de implementação

A versão exata do Node e os nomes finais dos comandos serão definidos conforme a compatibilidade confirmada durante a implementação. Eventuais vulnerabilidades sem correção dentro dos majors atuais serão registradas, sem promover upgrades de maior impacto fora do escopo aprovado.
