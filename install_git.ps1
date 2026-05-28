$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

Write-Host "Fetching latest Git release info..."
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/git-for-windows/git/releases/latest"
$asset = $release.assets | Where-Object { $_.name -match "Git-.*-64-bit\.exe$" } | Select-Object -First 1

if (-not $asset) {
    Write-Host "Could not find 64-bit installer."
    exit 1
}

$url = $asset.browser_download_url
$outFile = "git-installer.exe"

Write-Host "Downloading Git from $url ..."
Invoke-WebRequest -Uri $url -OutFile $outFile

Write-Host "Installing Git silently. This may take a minute..."
$process = Start-Process -FilePath ".\$outFile" -ArgumentList "/VERYSILENT /NORESTART /NOCANCEL /SP- /CLOSEAPPLICATIONS /RESTARTAPPLICATIONS" -Wait -PassThru

if ($process.ExitCode -eq 0) {
    Write-Host "Git installed successfully!"
} else {
    Write-Host "Git installation failed with exit code $($process.ExitCode)."
}
