#!/usr/bin/env bash
# Build do projeto ContosoPcfSample sem Power Platform CLI. Usado localmente e pelo pipeline.
# Uso: ./build.sh [Debug|Release]   ->  solutions/ContosoPcfSample/bin/<Configuration>/ContosoPcfSample.zip
# Etapas: dependências travadas (npm ci) -> testes -> lint + build do controle -> pacote da solution.
set -Eeuo pipefail
CONFIGURATION="${1:-Release}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

( cd "$ROOT/controls/TextInput" && npm ci && npm test )
dotnet build "$ROOT/solutions/ContosoPcfSample/ContosoPcfSample.cdsproj" -c "$CONFIGURATION"

ls -l "$ROOT/solutions/ContosoPcfSample/bin/$CONFIGURATION/"*.zip
