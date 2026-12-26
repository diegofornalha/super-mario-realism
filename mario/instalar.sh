#!/bin/sh
# Liga o módulo: copia esta pasta para a do módulo na máquina e sobe a página do jogo só em 127.0.0.1:<PORTA>.
# Quem roda é o meu-bot (página Módulos), com MODULO_DIR e MODULO_PAGINA_TOKEN (arquivo com o token da página).
set -eu
AQUI=$(cd "$(dirname "$0")" && pwd)
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
: "${MODULO_DIR:?rode pelo meu-bot (página Módulos): falta MODULO_DIR}"
: "${MODULO_PAGINA_TOKEN:?rode pelo meu-bot (página Módulos): falta MODULO_PAGINA_TOKEN}"
. "$AQUI/config.sh"
command -v node >/dev/null 2>&1 || { echo "falta o Node 20 ou mais novo nesta máquina (comando node)"; exit 2; }
[ "$(node -p 'Number(process.versions.node.split(".")[0]) >= 20')" = "true" ] || { echo "o Node desta máquina é antigo: a página precisa do 20 ou mais novo"; exit 2; }
mkdir -p "$MODULO_DIR"
chmod go-rwx "$MODULO_DIR"

# Cópia inteira ou nenhuma: monta ao lado e troca.
rm -rf "$MODULO_DIR/app.novo"; mkdir "$MODULO_DIR/app.novo"
(cd "$AQUI" && tar cf - .) | (cd "$MODULO_DIR/app.novo" && tar xf -)
parar
porta_aberta && { echo "a porta $PORTA já está em uso por outro programa nesta máquina"; exit 3; }
rm -rf "$MODULO_DIR/app"; mv "$MODULO_DIR/app.novo" "$MODULO_DIR/app"

# Vigia: um laço em volta do node que sobe a página de novo se ela sair; ao receber o sinal de parada leva a página junto.
export PORTA MODULO_PAGINA_TOKEN
nohup sh -c 'echo $$ >"$1"; trap "kill \$F 2>/dev/null; exit 0" TERM INT; while :; do node "$2" & F=$!; wait $F; echo "[vigia] a página saiu; volta em 3 s"; sleep 3; done' vigia "$MODULO_DIR/servico.pid" "$MODULO_DIR/app/server.mjs" >"$MODULO_DIR/servico.log" 2>&1 &

i=0; while [ $i -lt 40 ]; do porta_aberta && { echo "$ID=no-ar porta=$PORTA"; exit 0; }; sleep 0.25; i=$((i+1)); done
echo "a página não subiu em 127.0.0.1:$PORTA: $(tail -n 3 "$MODULO_DIR/servico.log" | tr '\n' ' ')"; exit 3
