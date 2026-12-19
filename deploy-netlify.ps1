# Deploy the Hobartics website to Netlify Free with the Netlify CLI.
# Run in PowerShell from the website folder:
#   powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1
# Dry run (stages files, uploads nothing):
#   powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1 -DryRun
# First time: if asked, choose "Create & configure a new site" and use the name hobartics37028.

param(
  [switch]$DryRun,
  [string]$SiteName = "hobartics37028"
)

$ErrorActionPreference = "Stop"
$SiteDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Stage = Join-Path $SiteDir ".netlify-dist"

# Stage only the site files (no .git, scripts, guide or zip)
if (Test-Path $Stage) { Remove-Item $Stage -Recurse -Force }
New-Item -ItemType Directory -Path $Stage | Out-Null

$items = @(
  "index.html", "drivecoach.html", "styles.css", "main.js",
  "robots.txt", "sitemap.xml", "site.webmanifest", "netlify.toml",
  "favicon.ico", "apple-touch-icon.png", "android-chrome-192x192.png", "android-chrome-512x512.png"
) + (Get-ChildItem -Path $SiteDir -Filter "favicon-*.png" -File | ForEach-Object { $_.Name })

$all = @($items) + @("assets")
foreach ($item in $all) {
  $src = Join-Path $SiteDir $item
  if (Test-Path $src) { Copy-Item -Path $src -Destination $Stage -Recurse -Force }
}

Write-Host "Staged files in .netlify-dist:"
Get-ChildItem -Path $Stage -Recurse -File | ForEach-Object {
  Write-Host ("  " + $_.FullName.Substring($Stage.Length + 1))
}
Write-Host ""

if ($DryRun) {
  Write-Host "Dry run only. Nothing was uploaded."
  Write-Host "It would run: npx --yes netlify-cli deploy --dir=`"$Stage`" --prod"
  exit 0
}

$npx = Get-Command npx -ErrorAction SilentlyContinue
if (-not $npx) {
  Write-Host "npx was not found. Node.js is not installed (or not on PATH)."
  Write-Host ""
  Write-Host "Choose one:"
  Write-Host "  1. Easiest, no install: drag hobartics-netlify.zip onto https://app.netlify.com/drop"
  Write-Host "  2. Install Node.js LTS from https://nodejs.org, open a new PowerShell window, then run this script again."
  exit 1
}

if (-not $env:NETLIFY_AUTH_TOKEN) {
  Write-Host "No NETLIFY_AUTH_TOKEN set. Netlify CLI will ask you to log in with a browser."
}

$stateFile = Join-Path $SiteDir ".netlify\state.json"
if (-not (Test-Path $stateFile)) {
  Write-Host "First deploy: when Netlify asks, choose 'Create & configure a new site' and use the name $SiteName"
  Write-Host "(the address becomes https://$SiteName.netlify.app if that name is free)."
  Write-Host ""
}

& npx --yes netlify-cli deploy --dir="$Stage" --prod
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Netlify deploy stopped with exit code $LASTEXITCODE. Read the message above."
  exit $LASTEXITCODE
}

Write-Host ""
Write-Host "Done. If this was your first Netlify deploy, update the links to the new address:"
Write-Host "  powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 https://YOUR-SITE.netlify.app"
Write-Host "  powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1"
