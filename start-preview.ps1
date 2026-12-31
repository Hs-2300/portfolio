$ErrorActionPreference = 'Stop'
# Resolve the project from this script, regardless of the terminal's directory.
Set-Location -LiteralPath $PSScriptRoot
$previewUrl = 'http://localhost:4321/portfolio/zh/projects/gold-of-historia/'
$previewRunning = $false
try {
    $response = Invoke-WebRequest -Uri $previewUrl -TimeoutSec 3 -NoProxy
    $previewRunning = $response.StatusCode -eq 200 -and $response.Content.Contains('Gold of Historia')
} catch { }
if ($previewRunning) {
    Start-Process $previewUrl
    Write-Host "Preview already running: $previewUrl"
    exit 0
}
if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot 'node_modules/astro/astro.js'))) {
    throw 'Dependencies missing. Run npm install in the project directory first.'
}
Write-Host "Open $previewUrl after the server is ready. Keep this terminal open."
& npm.cmd run dev -- --port 4321
exit $LASTEXITCODE
