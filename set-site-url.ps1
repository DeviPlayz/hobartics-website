# Change the public base URL in the site files.
# Updates canonical links, share tags (og:url, og:image, twitter:image), robots.txt and sitemap.xml.
# Run in PowerShell from the website folder:
#   powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 https://hobartics37028.netlify.app
# Later, for the custom domain:
#   powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 https://hobarticsftc.com
# The current base URL is kept in the file .site-url.

param(
  [Parameter(Mandatory = $true)]
  [string]$Url
)

$ErrorActionPreference = "Stop"
$SiteDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$State = Join-Path $SiteDir ".site-url"

if (-not (Test-Path $State)) {
  Write-Host "Missing .site-url (the current base URL)."
  exit 1
}

$New = $Url.Trim()
if (-not $New.EndsWith("/")) { $New = $New + "/" }
if ($New -notmatch "^https?://") {
  Write-Host "The address must start with https://"
  exit 1
}

$Old = (Get-Content -Path $State -Raw).Trim()
if (-not $Old.EndsWith("/")) { $Old = $Old + "/" }

if ($Old -eq $New) {
  Write-Host "The site files already use $New"
  exit 0
}

$utf8 = New-Object System.Text.UTF8Encoding($false)
foreach ($name in @("index.html", "drivecoach.html", "robots.txt", "sitemap.xml")) {
  $path = Join-Path $SiteDir $name
  $text = [System.IO.File]::ReadAllText($path, $utf8)
  $text = $text.Replace($Old, $New)
  [System.IO.File]::WriteAllText($path, $text, $utf8)
  Write-Host "Updated $name"
}

[System.IO.File]::WriteAllText($State, $New + "`r`n", $utf8)
Write-Host "Base URL is now $New"
Write-Host "Next: run deploy-netlify.ps1 to publish the change."
