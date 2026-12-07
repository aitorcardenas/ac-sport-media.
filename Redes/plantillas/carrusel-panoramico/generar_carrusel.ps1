param(
    [Parameter(Mandatory = $true)]
    [string]$ConfigPath
)

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = "Stop"

$config = Get-Content -Path $ConfigPath -Raw -Encoding UTF8 | ConvertFrom-Json
$outDir = $config.outputDir
if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir | Out-Null
}

$slideW = 1080
$slideH = 1350
$numSlides = [int]$config.numSlides
if ($numSlides -lt 2) { $numSlides = 6 }
$totalW = $slideW * $numSlides
$totalH = $slideH

function Get-JpegCodec {
    return [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" } | Select-Object -First 1
}

function Save-Jpeg($bmp, $path, $quality = 95) {
    $codec = Get-JpegCodec
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
    $bmp.Save($path, $codec, $encParams)
    $encParams.Dispose()
}

function Draw-PhotoWithShadow {
    param($g, [string]$Path, [int]$X, [int]$Y, [int]$TargetW, [int]$TargetH, [bool]$Rotate270 = $false, [bool]$Rotate90 = $false)
    $img = [System.Drawing.Image]::FromFile($Path)
    if ($Rotate270) { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
    elseif ($Rotate90) { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }

    $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(110, 0, 0, 0))
    $g.FillRectangle($shadowBrush, $X + 12, $Y + 14, $TargetW, $TargetH)
    $shadowBrush.Dispose()

    $ratioSrc = $img.Width / $img.Height
    $ratioDst = $TargetW / $TargetH

    if ($ratioSrc -gt $ratioDst) {
        $cropH = $img.Height
        $cropW = [int][Math]::Round($cropH * $ratioDst)
        $cropX = [int][Math]::Round(($img.Width - $cropW) / 2)
        $cropY = 0
    } else {
        $cropW = $img.Width
        $cropH = [int][Math]::Round($cropW / $ratioDst)
        $cropX = 0
        $cropY = [int][Math]::Round(($img.Height - $cropH) / 2)
    }

    $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
    $dstRect = New-Object System.Drawing.Rectangle($X, $Y, $TargetW, $TargetH)
    $g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(70, 56, 189, 248), 2)
    $g.DrawRectangle($pen, $X, $Y, $TargetW, $TargetH)
    $pen.Dispose()
    $img.Dispose()
}

$master = New-Object System.Drawing.Bitmap($totalW, $totalH)
$g = [System.Drawing.Graphics]::FromImage($master)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Fondo degradado oscuro continuo
$bgRect = New-Object System.Drawing.Rectangle(0, 0, $totalW, $totalH)
$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $bgRect,
    [System.Drawing.Color]::FromArgb(10, 14, 22),
    [System.Drawing.Color]::FromArgb(15, 23, 42),
    0.0
)
$g.FillRectangle($bgBrush, $bgRect)
$bgBrush.Dispose()

# Líneas continuas de pista
$lanePen1 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(35, 56, 189, 248), 3)
$lanePen2 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(20, 248, 250, 252), 2)
for ($i = 0; $i -lt 5; $i++) {
    $yBase = 240 + ($i * 210)
    $pts = @(
        (New-Object System.Drawing.Point(0, ($yBase + 60))),
        (New-Object System.Drawing.Point([int]($totalW * 0.25), ($yBase - 50))),
        (New-Object System.Drawing.Point([int]($totalW * 0.50), ($yBase + 70))),
        (New-Object System.Drawing.Point([int]($totalW * 0.75), ($yBase - 40))),
        (New-Object System.Drawing.Point($totalW, ($yBase + 30)))
    )
    if ($i % 2 -eq 0) { $g.DrawCurve($lanePen1, $pts) } else { $g.DrawCurve($lanePen2, $pts) }
}
$lanePen1.Dispose(); $lanePen2.Dispose()

# Fotos
foreach ($p in $config.photos) {
    $r270 = [bool]($p.rotate -eq 270)
    $r90 = [bool]($p.rotate -eq 90)
    Draw-PhotoWithShadow $g $p.path ([int]$p.x) ([int]$p.y) ([int]$p.w) ([int]$p.h) $r270 $r90
}

# Tipografía
$white = [System.Drawing.Color]::FromArgb(248, 250, 252)
$muted = [System.Drawing.Color]::FromArgb(148, 163, 184)
$accent = [System.Drawing.Color]::FromArgb(56, 189, 248)

$brushWhite = New-Object System.Drawing.SolidBrush($white)
$brushMuted = New-Object System.Drawing.SolidBrush($muted)
$brushAccent = New-Object System.Drawing.SolidBrush($accent)

$fontKicker = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
$fontHero = New-Object System.Drawing.Font("Segoe UI", 46, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Regular)
$fontFoot = New-Object System.Drawing.Font("Segoe UI", 15, [System.Drawing.FontStyle]::Bold)
$fontCTA = New-Object System.Drawing.Font("Segoe UI", 34, [System.Drawing.FontStyle]::Bold)

# Portada (Slide 1)
$g.DrawString($config.brandLabel, $fontKicker, $brushAccent, 64, 72)
$g.DrawString($config.heroTitle, $fontHero, $brushWhite, 60, 140)
$g.DrawString($config.heroSubtitle, $fontSub, $brushMuted, 64, 420)

# Etiquetas por slide (si se definen)
for ($s = 0; $s -lt $config.slideTags.Count; $s++) {
    $tagText = $config.slideTags[$s]
    if ($tagText) {
        $g.DrawString($tagText.ToUpper(), $fontKicker, $brushAccent, (($s + 1) * $slideW + 60), 72)
    }
}

# Cierre CTA (última slide, derecha)
$ctaX = (($numSlides - 1) * $slideW) + 580
$g.DrawString($config.ctaTitle, $fontCTA, $brushWhite, $ctaX, 340)
$g.DrawString($config.ctaSubtitle, $fontSub, $brushMuted, ($ctaX + 4), 490)
$g.DrawString($config.handle, $fontKicker, $brushAccent, ($ctaX + 4), 620)

# Footer continuo
for ($s = 0; $s -lt $numSlides; $s++) {
    $sx = ($s * $slideW) + 64
    $numTxt = ("{0:D2} / {1:D2}" -f ($s + 1), $numSlides)
    $g.DrawString("$($config.brandLabel)  ·  $($config.handle)", $fontFoot, $brushMuted, $sx, ($totalH - 64))
    $sz = $g.MeasureString($numTxt, $fontFoot)
    $g.DrawString($numTxt, $fontFoot, $brushAccent, (($s + 1) * $slideW - 64 - $sz.Width), ($totalH - 64))
}

$fontKicker.Dispose(); $fontHero.Dispose(); $fontSub.Dispose(); $fontFoot.Dispose(); $fontCTA.Dispose()
$brushWhite.Dispose(); $brushMuted.Dispose(); $brushAccent.Dispose()

Save-Jpeg $master (Join-Path $outDir "panorama_full.jpg") 90

for ($s = 0; $s -lt $numSlides; $s++) {
    $slice = New-Object System.Drawing.Bitmap($slideW, $slideH)
    $gs = [System.Drawing.Graphics]::FromImage($slice)
    $srcRect = New-Object System.Drawing.Rectangle(($s * $slideW), 0, $slideW, $slideH)
    $dstRect = New-Object System.Drawing.Rectangle(0, 0, $slideW, $slideH)
    $gs.DrawImage($master, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $gs.Dispose()
    Save-Jpeg $slice (Join-Path $outDir ("slide_{0:D2}.jpg" -f ($s + 1))) 95
    $slice.Dispose()
}

$g.Dispose()
$master.Dispose()
Write-Host "Carrusel panorámico generado en $outDir"
