# GRC-SAM Endpoint Telemetry Collector (Read-Only)
# Collects installed software strings from Windows 64-bit & 32-bit Uninstall Registry Hives
# Usage: powershell -ExecutionPolicy Bypass -File .\collect_telemetry.ps1

$hostname = $env:COMPUTERNAME
$username = $env:USERNAME
$timestamp = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ssZ")

$registryPaths = @(
    "HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*"
)

$discovered = @()
foreach ($path in $registryPaths) {
    if (Test-Path $path) {
        Get-ItemProperty $path -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName } | ForEach-Object {
            $discovered += [PSCustomObject]@{
                rawTitle      = $_.DisplayName
                publisher     = if ($_.Publisher) { $_.Publisher } else { "Unknown Publisher" }
                version       = if ($_.DisplayVersion) { $_.DisplayVersion } else { "1.0.0" }
                endpoint      = $hostname
                owner         = $username
                department    = "Operations"
                installedDate = (Get-Date).ToString("yyyy-MM-dd")
            }
        }
    }
}

$output = [PSCustomObject]@{
    schemaVersion = "2.0"
    collectedAt   = $timestamp
    host          = $hostname
    totalFound    = $discovered.Count
    assets        = $discovered | Select-Object -First 40
}

$outFile = Join-Path $PSScriptRoot "host_telemetry_$hostname.json"
$output | ConvertTo-Json -Depth 4 | Out-File -FilePath $outFile -Encoding UTF8
Write-Host "GRC-SAM Telemetry exported $($discovered.Count) records (top 40 packaged) to: $outFile"
