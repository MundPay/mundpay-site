#!/usr/bin/env bash
# Hook SessionStart: relata o estado do ambiente para o Claude no início da sessão.
# Nunca imprime valores de segredos — só se estão preenchidos ou não.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

ok()   { echo "  [OK]    $1"; }
warn() { echo "  [FALTA] $1"; }

has_env() { [ -f .env ] && grep -Eq "^$1=.+" .env; }

echo "Relatório do ambiente (template MundPay):"

# 1. Second Brain (requisito)
if [ -n "${SECOND_BRAIN_MCP_TOKEN:-}" ]; then
  ok "SECOND_BRAIN_MCP_TOKEN definido no ambiente"
else
  warn "SECOND_BRAIN_MCP_TOKEN não definido — MCP do Second Brain não vai autenticar (ver .claude/rules/second-brain.md)"
fi
code=$(curl -s -o /dev/null -m 4 -w '%{http_code}' https://mcp.vpn.mundpay.com.br/mcp 2>/dev/null)
if [ -n "$code" ] && [ "$code" != "000" ]; then
  ok "VPN: servidor do Second Brain alcançável"
else
  warn "VPN: mcp.vpn.mundpay.com.br inacessível — VPN da MundPay provavelmente desligada"
fi

# 2. Configuração local
if [ -f .env ]; then ok ".env existe"; else warn ".env não existe — rode: npm run setup"; fi
[ -d node_modules ] && ok "dependências instaladas" || warn "dependências não instaladas — rode: npm install"

# 3. Infra local
if command -v docker >/dev/null 2>&1; then
  running=$(docker compose ps --status running --services 2>/dev/null | tr '\n' ' ')
  for s in postgres redis authentik-server authentik-worker; do
    case " $running " in *" $s "*) ;; *) missing="$missing $s";; esac
  done
  if [ -z "$missing" ]; then ok "infra local rodando (postgres, redis, authentik)"; else warn "serviços parados:$missing — rode: npm run setup"; fi
else
  warn "Docker não encontrado — necessário para a infra local"
fi

# 4. Acesso a dados da MundPay
has_env MUNDPAY_DATABASE_URL && ok "MUNDPAY_DATABASE_URL preenchida (leitura)" || warn "MUNDPAY_DATABASE_URL vazia — pedir URL de leitura ao time de tecnologia quando precisar ler dados da MundPay"
if has_env MUNDPAY_API_URL && has_env MUNDPAY_API_KEY; then ok "API MundPay configurada (escrita)"; else warn "MUNDPAY_API_URL/MUNDPAY_API_KEY vazias — pedir ao time de tecnologia quando precisar gravar dados na MundPay"; fi

[ -f docs/solicitacao-de-endpoints.md ] && grep -q "| pendente |" docs/solicitacao-de-endpoints.md && echo "  [INFO]  Há endpoints pendentes em docs/solicitacao-de-endpoints.md"
exit 0
