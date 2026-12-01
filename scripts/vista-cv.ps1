# Genera public\cv-vista.png (la vista previa del CV) a partir de public\Isidro_Moreno_CV.pdf.
# Ejecutalo cada vez que cambies el CV:  powershell -ExecutionPolicy Bypass -File scripts\vista-cv.ps1
# Usa el lector de PDF de Windows. Solo convierte la primera pagina.
$ErrorActionPreference = "Stop"
$raiz = Split-Path $PSScriptRoot -Parent
$pdf = Join-Path $raiz "public\Isidro_Moreno_CV.pdf"
$png = Join-Path $raiz "public\cv-vista.png"

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]

$metodos = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq "AsTask" -and $_.GetParameters().Count -eq 1 }
function Wait-Resultado($operacion, [Type]$tipo) {
  $m = $metodos | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
  $tarea = $m.MakeGenericMethod($tipo).Invoke($null, @($operacion)); $tarea.Wait(); $tarea.Result
}
function Wait-Accion($accion) {
  $m = $metodos | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq "IAsyncAction" } | Select-Object -First 1
  $m.Invoke($null, @($accion)).Wait()
}

$archivo = Wait-Resultado ([Windows.Storage.StorageFile]::GetFileFromPathAsync($pdf)) ([Windows.Storage.StorageFile])
$doc = Wait-Resultado ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($archivo)) ([Windows.Data.Pdf.PdfDocument])
if ($doc.PageCount -gt 1) { Write-Warning "El CV tiene $($doc.PageCount) paginas; la vista previa solo muestra la primera." }

$pagina = $doc.GetPage(0)
$flujo = [Windows.Storage.Streams.InMemoryRandomAccessStream]::new()
$opciones = [Windows.Data.Pdf.PdfPageRenderOptions]::new()
$opciones.DestinationWidth = 1600
Wait-Accion ($pagina.RenderToStreamAsync($flujo, $opciones))

$salida = [System.IO.File]::Create($png)
[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($flujo).CopyTo($salida)
$salida.Dispose(); $pagina.Dispose(); $flujo.Dispose()
"Listo: $png"
