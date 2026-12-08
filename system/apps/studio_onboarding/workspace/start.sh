#!/usr/bin/env bash
set -euo pipefail

app_dir=$1
if [[ ! -s "$app_dir/dist/index.html" ]]; then
    system/node_modules/.bin/vite build --config "$app_dir/vite.config.ts"
fi
python3 system/scripts/forward_port.py --manifest "$app_dir/app.toml" --url http://localhost:8554
exec .venv/bin/python "$app_dir/runner.py"
