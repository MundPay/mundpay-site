#!/bin/sh
# Roda só na PRIMEIRA subida do Postgres (volume vazio).
# Cria dois bancos isolados, cada um com seu usuário:
#   - authentik → uso interno do Authentik (não mexa)
#   - app       → banco da sua aplicação
set -e

psql -v ON_ERROR_STOP=1 --username postgres <<-EOSQL
  CREATE USER authentik WITH PASSWORD '${AUTHENTIK_DB_PASSWORD}';
  CREATE DATABASE authentik OWNER authentik;

  CREATE USER ${APP_DB_USER} WITH PASSWORD '${APP_DB_PASSWORD}';
  CREATE DATABASE ${APP_DB_NAME} OWNER ${APP_DB_USER};
EOSQL
