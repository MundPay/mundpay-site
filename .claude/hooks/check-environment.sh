#!/usr/bin/env bash
# SessionStart do Claude. Mostra somente a presença de configurações locais.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if [ -d node_modules ]; then
  echo "Dependências do site instaladas."
else
  echo "Rode npm ci para instalar as dependências do site."
fi

if [ ! -f .env ]; then
  echo "Rode npm run setup para preparar o .env local."
fi

if [ -z "${SECOND_BRAIN_MCP_TOKEN:-}" ]; then
  echo "Configure o Second Brain se a tarefa envolver dados ou processos internos da Mundpay."
fi
