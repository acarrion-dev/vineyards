#!/usr/bin/env bash
set -euo pipefail

# Ensure data directory exists for SQLite on Elastic Beanstalk (AL2 Node.js platform)
DATA_DIR="/var/app/data"
mkdir -p "$DATA_DIR"
chmod 775 "$DATA_DIR"
# Attempt to set ownership to the web app user if present
if id "webapp" &>/dev/null; then
  chown -R webapp:webapp "$DATA_DIR"
fi

echo "Postdeploy: ensured $DATA_DIR exists with proper permissions"
