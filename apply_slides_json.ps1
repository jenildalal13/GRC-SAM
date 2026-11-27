Add-Type -AssemblyName System.IO.Compression.FileSystem

$baseDir = "C:\Users\jenil\OneDrive\Desktop\MinorProject_NFSU"
$tempDir = Join-Path $baseDir "temp_pptx"
$outputPptx = Join-Path $baseDir "GRC-SAM_MidSemester_Presentation.pptx"
$jsonPath = Join-Path $baseDir "slides_data.json"

$jsonRaw = Get-Content -Raw -Path $jsonPath -Encoding UTF8
$data = ConvertFrom-Json $jsonRaw

for ($i = 1; $i -le 12; $i++) {
    $slideKey = "slide$i"
    $slideConf = $data.$slideKey
    if (-not $slideConf) { continue }
    
    $slidePath = Join-Path $tempDir "ppt\slides\slide$i.xml"
    [xml]$xml = Get-Content $slidePath
    $nsm = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
    $nsm.AddNamespace("p", "http://schemas.openxmlformats.org/presentationml/2006/main")
    $nsm.AddNamespace("a", "http://schemas.openxmlformats.org/drawingml/2006/main")
    
    # Process shapes by ID
    if ($slideConf.shapes) {
        foreach ($item in $slideConf.shapes) {
            $id = $item.id
            $text = $item.text
            $sp = $xml.SelectSingleNode("//p:sp[p:nvSpPr/p:cNvPr/@id='$id']", $nsm)
            if ($sp) {
                $textNodes = $sp.SelectNodes(".//a:t", $nsm)
                if ($textNodes.Count -gt 0) {
                    $textNodes[0].InnerText = $text
                    for ($k = 1; $k -lt $textNodes.Count; $k++) {
                        $textNodes[$k].InnerText = ""
                    }
                }
            }
        }
    }
    
    # Process named shapes
    if ($slideConf.namedShapes) {
        foreach ($item in $slideConf.namedShapes) {
            $name = $item.name
            $text = $item.text
            $sp = $xml.SelectSingleNode("//p:sp[p:nvSpPr/p:cNvPr/@name='$name']", $nsm)
            if ($sp) {
                $textNodes = $sp.SelectNodes(".//a:t", $nsm)
                if ($textNodes.Count -gt 0) {
                    $textNodes[0].InnerText = $text
                    for ($k = 1; $k -lt $textNodes.Count; $k++) {
                        $textNodes[$k].InnerText = ""
                    }
                }
            }
        }
    }
    
    $xml.Save($slidePath)
    Write-Output "Updated slide$i.xml"
}

# Repack into target PPTX
if (Test-Path $outputPptx) { Remove-Item -Force $outputPptx }
[System.IO.Compression.ZipFile]::CreateFromDirectory($tempDir, $outputPptx)

Write-Output "Successfully generated: $outputPptx ($((Get-Item $outputPptx).Length) bytes)"
