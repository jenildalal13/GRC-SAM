# GRC-SAM v2.0 Zero-Dependency PowerShell Backend & Static Server
# Provides: Static Web Serving + REST API (/api/health, /api/state, /api/scan, /api/remediate)
# Persistence: JSON Flat-File Database at .\data\grc_sam_db.json

$port = 5500
$folder = "$PSScriptRoot"
$dataDir = Join-Path $folder "data"
$dbFile = Join-Path $dataDir "grc_sam_db.json"
$scriptsDir = Join-Path $dataDir "remediation_scripts"

if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir -Force | Out-Null }
if (-not (Test-Path $scriptsDir)) { New-Item -ItemType Directory -Path $scriptsDir -Force | Out-Null }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
$startedAt = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ssZ")

Write-Host "GRC-SAM v2.0 Backend & Prototype Server running at http://localhost:$port/"
Write-Host "JSON Persistence Store: $dbFile"
Write-Host "Press Ctrl+C to stop."

function Send-Json($response, $statusCode, $obj) {
    $json = $obj | ConvertTo-Json -Depth 10
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $response.StatusCode = $statusCode
    $response.ContentType = "application/json; charset=utf-8"
    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
}

function Read-RequestBody($request) {
    $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
    $body = $reader.ReadToEnd()
    $reader.Close()
    return $body
}

function Get-LocalRegistrySoftware {
    $hostname = $env:COMPUTERNAME
    $username = $env:USERNAME
    $today = (Get-Date).ToString("yyyy-MM-dd")
    $paths = @(
        "HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*"
    )
    $items = @()
    foreach ($p in $paths) {
        if (Test-Path $p) {
            Get-ItemProperty $p -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName } | ForEach-Object {
                $items += [PSCustomObject]@{
                    rawTitle      = $_.DisplayName
                    publisher     = if ($_.Publisher) { $_.Publisher } else { "Unknown Publisher" }
                    version       = if ($_.DisplayVersion) { $_.DisplayVersion } else { "1.0.0" }
                    endpoint      = $hostname
                    owner         = $username
                    department    = "Operations"
                    installedDate = $today
                }
            }
        }
    }
    return [PSCustomObject]@{
        host       = $hostname
        totalFound = $items.Count
        assets     = $items | Select-Object -First 20
    }
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $path = $request.Url.LocalPath
        $method = $request.HttpMethod

        # --- REST API ROUTES ---
        if ($path -eq "/api/health" -and $method -eq "GET") {
            Send-Json $response 200 ([PSCustomObject]@{
                status    = "online"
                backend   = "PowerShell HttpListener"
                host      = $env:COMPUTERNAME
                startedAt = $startedAt
                dbExists  = (Test-Path $dbFile)
            })
        }
        elseif ($path -eq "/api/state" -and $method -eq "GET") {
            if (Test-Path $dbFile) {
                $rawDb = Get-Content $dbFile -Raw -Encoding UTF8
                $bytes = [System.Text.Encoding]::UTF8.GetBytes($rawDb)
                $response.StatusCode = 200
                $response.ContentType = "application/json; charset=utf-8"
                $response.ContentLength64 = $bytes.Length
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                Send-Json $response 200 ([PSCustomObject]@{ empty = $true })
            }
        }
        elseif ($path -eq "/api/state" -and $method -eq "POST") {
            $body = Read-RequestBody $request
            [System.IO.File]::WriteAllText($dbFile, $body, [System.Text.Encoding]::UTF8)
            Send-Json $response 200 ([PSCustomObject]@{ saved = $true; path = $dbFile })
        }
        elseif ($path -eq "/api/scan" -and $method -eq "POST") {
            $scanResult = Get-LocalRegistrySoftware
            Send-Json $response 200 $scanResult
        }
        elseif ($path -eq "/api/remediate" -and $method -eq "POST") {
            $body = Read-RequestBody $request | ConvertFrom-Json
            $safeId = ($body.violationId -replace '[^a-zA-Z0-9_-]', '')
            $scriptPath = Join-Path $scriptsDir "remediate_$safeId.ps1"
            [System.IO.File]::WriteAllText($scriptPath, $body.script, [System.Text.Encoding]::UTF8)
            Send-Json $response 200 ([PSCustomObject]@{ staged = $true; scriptPath = $scriptPath })
        }
        else {
            # --- STATIC FILE SERVING ---
            if ($path -eq "/" -or $path -eq "") { $path = "/index.html" }
            $localPath = Join-Path $folder $path.TrimStart('/')
            if (Test-Path $localPath -PathType Leaf) {
                $bytes = [System.IO.File]::ReadAllBytes($localPath)
                $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
                $mime = "text/html; charset=utf-8"
                if ($ext -eq ".css") { $mime = "text/css; charset=utf-8" }
                elseif ($ext -eq ".js") { $mime = "application/javascript; charset=utf-8" }
                elseif ($ext -eq ".png") { $mime = "image/png" }
                elseif ($ext -eq ".svg") { $mime = "image/svg+xml" }
                elseif ($ext -eq ".json") { $mime = "application/json; charset=utf-8" }
                elseif ($ext -eq ".ps1") { $mime = "text/plain; charset=utf-8" }

                $response.StatusCode = 200
                $response.ContentType = $mime
                $response.ContentLength64 = $bytes.Length
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $response.StatusCode = 404
                $errBytes = [System.Text.Encoding]::UTF8.GetBytes("File not found")
                $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
            }
        }
        $response.OutputStream.Close()
    } catch {
        try { $context.Response.OutputStream.Close() } catch {}
    }
}
