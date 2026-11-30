# Genera las capturas publicas: pocas pantallas, resolucion reducida y marca de agua.
# Lee de capturas-originales\listas (no se publica) y escribe en public\proyectos.
# Uso, desde la carpeta del proyecto:  powershell -File scripts\proteger-capturas.ps1
Add-Type -AssemblyName System.Drawing
$raiz = Split-Path $PSScriptRoot -Parent
$origen = Join-Path $raiz "capturas-originales\listas"
$destino = Join-Path $raiz "public\proyectos"
$marca = "$([char]0x00A9) Isidro Moreno D$([char]0x00ED)az"

# Para publicar otras pantallas, cambia esta lista. "ancho" es el ancho maximo en pixeles.
$publicar = @{
  "sigof"       = @{ ancho = 1100; marca = $true;  archivos = "sigoffinancierodashboard.png", "sigofcortedecaja.png", "sigofhistorialfinanciero.png" }
  "erp-voz"     = @{ ancho = 1100; marca = $true;  archivos = "erp-voz.png", "erp-dashboard.png", "erp-pos.png" }
  "gymflow"     = @{ ancho = 1100; marca = $true;  archivos = "gymflow-dashboard.png", "gymflow-membresias.png", "gymflow-notificaciones.png" }
  "stud-moreno" = @{ ancho = 420;  marca = $true;  archivos = "STUDMORENO_2.png", "STUDMORENO.png", "STUDMORENO_3.png" }
  # Son resultados del modelo sobre imagenes del dataset: sin marca.
  "vision-ia"   = @{ ancho = 1200; marca = $false; archivos = "vision-ia-normal.png", "vision-ia-sospechosa.png", "vision-ia-alerta.png", "01-historial-de-entrenamiento.png" }
}

foreach ($id in $publicar.Keys) {
  $cfg = $publicar[$id]
  $faltan = $cfg.archivos | Where-Object { -not (Test-Path -LiteralPath (Join-Path $origen "$id\$_")) }
  if ($faltan) { throw "Faltan en ${id}: $($faltan -join ', ')" }

  $carpeta = Join-Path $destino $id
  New-Item -ItemType Directory -Force $carpeta | Out-Null
  Get-ChildItem -LiteralPath $carpeta -File | Remove-Item

  foreach ($nombre in $cfg.archivos) {
    $img = [System.Drawing.Image]::FromFile((Join-Path $origen "$id\$nombre"))
    $escala = [Math]::Min(1.0, $cfg.ancho / $img.Width)
    $w = [int]($img.Width * $escala); $h = [int]($img.Height * $escala)
    $bmp = [System.Drawing.Bitmap]::new($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = "HighQualityBicubic"
    $g.DrawImage($img, 0, 0, $w, $h)

    if ($cfg.marca) {
      $g.TextRenderingHint = "AntiAliasGridFit"
      $fuente = [System.Drawing.Font]::new("Segoe UI", [single][Math]::Max(14, $w / 38), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
      # Gris semitransparente: se nota sobre fondos claros y oscuros.
      $pincel = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(62, 120, 128, 140))
      $t = $g.MeasureString($marca, $fuente)
      $g.TranslateTransform($w / 2, $h / 2)
      $g.RotateTransform(-24)
      $pasoX = $t.Width * 1.5; $pasoY = $t.Height * 5
      $fila = 0
      for ($y = - ($w + $h) / 2; $y -lt ($w + $h) / 2; $y += $pasoY) {
        $corrimiento = ($fila % 2) * $pasoX / 2
        for ($x = - ($w + $h) / 2; $x -lt ($w + $h) / 2; $x += $pasoX) {
          $g.DrawString($marca, $fuente, $pincel, [single]($x + $corrimiento), [single]$y)
        }
        $fila++
      }
      $fuente.Dispose(); $pincel.Dispose()
    }

    $bmp.Save((Join-Path $carpeta $nombre), [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose(); $img.Dispose()
  }
  "${id}: $($cfg.archivos.Count) imagenes"
}
