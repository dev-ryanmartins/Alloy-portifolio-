param()
Write-Host "Empacotando Alloy Atelier Portfolio para ZIP..." -ForegroundColor Cyan
if (Test-Path "alloy-atelier-portfolio.zip") { Remove-Item "alloy-atelier-portfolio.zip" }
Compress-Archive -Path * -DestinationPath "alloy-atelier-portfolio.zip" -Exclude @("node_modules", "dist", ".git", ".playwright-cli", "*.DS_Store")
Write-Host "Sucesso! Arquivo gerado: alloy-atelier-portfolio.zip" -ForegroundColor Green
