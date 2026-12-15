#!/usr/bin/env bash
set -e
echo "Gerando estrutura de assets do Alloy Atelier..."
node scripts/export_frames_zip.mjs

echo "Empacotando projeto completo para alloy-atelier-portfolio.zip via JSZip..."
node scripts/pack-zip.mjs

echo "Sucesso! Pronto para download e extração."
