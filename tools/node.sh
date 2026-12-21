#!/bin/bash
# Print the path of a node binary (18+), or exit 1. Like tools/scad.sh for OpenSCAD: node is not on the default PATH everywhere
# (the owner's Mac keeps it in ~/tools/node/bin). Override with NODE=/path/to/node.
for c in "${NODE:-}" "$(command -v node 2>/dev/null)" "$HOME/tools/node/bin/node" /opt/homebrew/bin/node /usr/local/bin/node /opt/node22/bin/node; do
  [ -n "$c" ] && [ -x "$c" ] || continue
  v="$("$c" -e 'process.stdout.write(process.versions.node.split(".")[0])' 2>/dev/null)" || continue
  [ "${v:-0}" -ge 18 ] && { echo "$c"; exit 0; }
done
exit 1
