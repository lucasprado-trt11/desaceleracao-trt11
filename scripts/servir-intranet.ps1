# Publica o portal na rede interna (intranet): compila se necessário e sobe o servidor de produção
# escutando em todas as interfaces. Uso: powershell -ExecutionPolicy Bypass -File scripts/servir-intranet.ps1 [-Porta 3000]
param([int]$Porta = 3000)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)

if (-not (Test-Path '.next/BUILD_ID')) { Write-Host 'Compilando o site...'; npm run build }

$ips = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object { $_.IPAddress }
Write-Host ''
Write-Host 'Endereços para acessar pela intranet:'
foreach ($ip in $ips) { Write-Host "  http://${ip}:$Porta" }
Write-Host "  http://$($env:COMPUTERNAME):$Porta   (pelo nome do computador)"
Write-Host ''
Write-Host 'Mantenha esta janela aberta. Para parar, pressione Ctrl+C.'
npx next start -H 0.0.0.0 -p $Porta
