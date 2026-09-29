# Gera os WAV da narração com a voz pt-BR instalada no Windows (Microsoft Maria) e converte para MP3.
# Uso: powershell -File scripts/synthesize-audio.ps1   (depois de: node scripts/build-audio-manifest.mjs)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content (Join-Path $PSScriptRoot '.audio/manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$out = Join-Path $root 'public/audio'
$tmp = Join-Path $PSScriptRoot '.audio/wav'
New-Item -ItemType Directory -Force $out, $tmp | Out-Null
$ffmpeg = (& node -e "console.log(require('ffmpeg-static'))").Trim()

Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SelectVoice('Microsoft Maria Desktop')
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)

foreach ($item in $manifest) {
  $mp3 = Join-Path $out ($item.file + '.mp3')
  if (Test-Path $mp3) { Write-Host "ok   $($item.file)"; continue }
  $wav = Join-Path $tmp ($item.file + '.wav')
  $synth.SetOutputToWaveFile($wav, $fmt)
  $synth.SpeakSsml($item.ssml)
  $synth.SetOutputToNull()
  & $ffmpeg -y -loglevel error -i $wav -ac 1 -ar 22050 -codec:a libmp3lame -b:a 32k $mp3
  Remove-Item $wav
  Write-Host ("gera {0} ({1:N1} MB)" -f $item.file, ((Get-Item $mp3).Length / 1MB))
}
$synth.Dispose()
