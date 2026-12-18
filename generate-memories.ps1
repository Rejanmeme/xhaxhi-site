$folder = Join-Path $PSScriptRoot "Memories"

$images = @(
    Get-ChildItem -LiteralPath $folder -File |
    Where-Object {
        $_.Extension -match '^\.(jpg|jpeg|png|webp|gif)$'
    } |
    Sort-Object Name |
    ForEach-Object {
        "Memories/$([Uri]::EscapeDataString($_.Name))"
    }
)

$json = ConvertTo-Json -InputObject $images

"window.memoryImages = $json;" |
    Set-Content -LiteralPath (Join-Path $folder "images.js") -Encoding UTF8

Write-Host "$($images.Count) Bilder erfolgreich erfasst!"