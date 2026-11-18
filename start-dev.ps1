# Check if PostgreSQL is already listening on port 5436
$conn = Get-NetTCPConnection -LocalPort 5436 -ErrorAction SilentlyContinue
if (-not $conn) {
    Write-Host "[1/2] Starting PostgreSQL on port 5436..." -ForegroundColor Cyan
    Start-Process -FilePath "C:\Program Files\PostgreSQL\18\bin\postgres.exe" -ArgumentList "-D `"C:\Users\USER\.portfolio-postgres-data`" -p 5436" -WindowStyle Hidden
    Start-Sleep -Seconds 2
} else {
    Write-Host "[1/2] PostgreSQL is already active on port 5436." -ForegroundColor Green
}

Write-Host "[2/2] Launching Next.js on http://localhost:3002..." -ForegroundColor Cyan
npm run dev
