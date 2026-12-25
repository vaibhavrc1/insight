param(
  [Parameter(Mandatory=$true)]
  [string]$Version,
  [Parameter(Mandatory=$true)]
  [string]$Description
)

$ErrorActionPreference = 'Stop'
$DeploymentId = 'AKfycbxa_1C-MdM-cKw8IlrB1Hpr4xmeK3CmtQaia7Xe4qiDUB8Sp-FfIbUl4CRjZPmq7e10hw'
$GasDir = Join-Path $PSScriptRoot 'gas'
$SyncedDir = Resolve-Path (Join-Path $PSScriptRoot '..\synced_project')

# 1. Basic JS syntax checks via Node
node -e "const fs=require('fs'); new Function(fs.readFileSync('$($GasDir -replace '\\','/')/Code.js','utf8')); const s=fs.readFileSync('$($GasDir -replace '\\','/')/Scripts.html','utf8').replace(/<\/?script[^>]*>/gi,''); new Function(s); console.log('Syntax checks passed');"
if ($LASTEXITCODE -ne 0) { throw 'Syntax check failed!' }

# 2. Mirror gas/* -> synced_project/
foreach ($f in 'Code.js','Index.html','Scripts.html','Styles.html','appsscript.json') {
  Copy-Item (Join-Path $GasDir $f) (Join-Path $SyncedDir $f) -Force
}

# 3. Push, version, and deploy
Push-Location $SyncedDir
try {
  npx.cmd @google/clasp push --force
  npx.cmd @google/clasp version "${Version}: $Description"
  npx.cmd @google/clasp deploy -i $DeploymentId -V $Version -d "${Version}: $Description"
} finally {
  Pop-Location
}
