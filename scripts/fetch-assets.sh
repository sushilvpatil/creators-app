#!/usr/bin/env bash
# Downloads the original Figma assets into public/assets using readable names.
set -e
cd "$(dirname "$0")/../public/assets"

dl() { curl -fL "$1" -o "$2" && echo "ok  $2"; }

P="https://www.figma.com/api/mcp/asset/4c7ee285-9b7f-479f-aadb-72a88de2348c"
dl "$P/a7e3125c979fc470.svg" icon-device-mobile.svg
dl "$P/9b8c3e16adcff8f9.png" landing-bg.png
dl "$P/057dd0b102ca9035.png" brand-mark.png
dl "$P/e1495bb293c6c734.svg" icon-google.svg
dl "$P/f31d87d70f5bb866.svg" icon-apple.svg

P2="https://www.figma.com/api/mcp/asset/22888588-3c80-47d0-8e20-05fd98ee5c81"
dl "$P2/7eae4cc3190be443.svg" icon-arrow-left.svg
dl "$P2/3eefbd2c0450f52f.svg" icon-eye.svg

P3="https://www.figma.com/api/mcp/asset/3625a368-cd4c-4d35-8943-2c362ff1a60c"
dl "$P3/4e50036563544c16.svg" icon-warning.svg

P4="https://www.figma.com/api/mcp/asset/3a3fadf1-3124-448a-a6dc-fe4e39dbb060"
dl "$P4/eb78efa7b6c20d94.svg" icon-envelope.svg

dl "https://www.figma.com/api/mcp/asset/90743053-b5f7-4eef-9386-f5c0aca0e5b5/5e11e6f6cd18b415.svg" icon-user.svg
dl "https://www.figma.com/api/mcp/asset/1afc3892-7b25-4861-92ac-cdb58805b207/130130001016610b.svg" icon-warning-error.svg
dl "https://www.figma.com/api/mcp/asset/668e950c-9ab5-44de-8bde-d40928aebd43/ddb427918660b617.svg" icon-image.svg