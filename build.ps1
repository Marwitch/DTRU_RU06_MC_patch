$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$SourceRoot = Join-Path $Root "src\main\java"
$ResourceRoot = Join-Path $Root "src\main\resources"
$BuildDir = Join-Path $Root "build\classes"
$DistDir = Join-Path $Root "dist"
$Version = "1.0.1"
$JarPath = Join-Path $DistDir "dtru-ru06-clientconfig-patch-$Version.jar"

if (Test-Path -LiteralPath $BuildDir) {
    Remove-Item -LiteralPath $BuildDir -Recurse -Force
}

New-Item -ItemType Directory -Force -Path $BuildDir | Out-Null
New-Item -ItemType Directory -Force -Path $DistDir | Out-Null

$Sources = Get-ChildItem -LiteralPath $SourceRoot -Recurse -Filter "*.java" | ForEach-Object { $_.FullName }
if (-not $Sources) {
    throw "No Java sources found in $SourceRoot"
}

javac --release 21 -d $BuildDir $Sources

$MetaInfSource = Join-Path $ResourceRoot "META-INF"
if (Test-Path -LiteralPath $MetaInfSource) {
    Copy-Item -LiteralPath $MetaInfSource -Destination (Join-Path $BuildDir "META-INF") -Recurse -Force
}

$LicensePath = Join-Path $Root "LICENSE"
if (Test-Path -LiteralPath $LicensePath) {
    Copy-Item -LiteralPath $LicensePath -Destination (Join-Path $BuildDir "LICENSE") -Force
}

Get-ChildItem -LiteralPath $DistDir -Filter "dtru-ru06-clientconfig-patch-*.jar" | Remove-Item -Force

jar --create --file $JarPath -C $BuildDir .

Write-Host "Built $JarPath"
jar --list --file $JarPath
