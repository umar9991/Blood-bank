# BloodFlow Manager - Setup Script (After PostgreSQL Installation)
# Run this script AFTER you have installed PostgreSQL locally

Write-Host "=== BloodFlow Manager Database Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if PostgreSQL is installed
Write-Host "Checking PostgreSQL installation..." -ForegroundColor Yellow
$psqlCheck = Get-Command psql -ErrorAction SilentlyContinue
if (-not $psqlCheck) {
    Write-Host "ERROR: PostgreSQL is not found in PATH." -ForegroundColor Red
    Write-Host "Please add PostgreSQL bin directory to your PATH:" -ForegroundColor Yellow
    Write-Host "  C:\Program Files\PostgreSQL\16\bin" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Or restart PowerShell after adding it to PATH." -ForegroundColor Yellow
    exit 1
}

Write-Host "PostgreSQL found [OK]" -ForegroundColor Green
Write-Host "" 

# Check if PostgreSQL service is running
Write-Host "Checking PostgreSQL service..." -ForegroundColor Yellow
$pgService = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue
if ($pgService) {
    if ($pgService.Status -eq "Running") {
        Write-Host "PostgreSQL service is running [OK]" -ForegroundColor Green
    } else {
        Write-Host "PostgreSQL service is not running. Starting..." -ForegroundColor Yellow
        Start-Service $pgService.Name
        Start-Sleep -Seconds 3
    }
} else {
    Write-Host "WARNING: Could not find PostgreSQL service" -ForegroundColor Yellow
    Write-Host "Make sure PostgreSQL is installed and service is running" -ForegroundColor Yellow
}

Write-Host ""

# Prompt for database password
Write-Host "Enter the password for PostgreSQL 'postgres' user:" -ForegroundColor Cyan
$securePassword = Read-Host -AsSecureString
$password = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword))

# Check if database exists
Write-Host ""
Write-Host "Checking if database exists..." -ForegroundColor Yellow
$dbExists = psql -U postgres -lqt 2>&1 | Select-String "bloodflow_manager"
if ($LASTEXITCODE -eq 0 -and $dbExists) {
    Write-Host "Database 'bloodflow_manager' already exists." -ForegroundColor Yellow
    $createDb = Read-Host "Do you want to recreate it? (y/N)"
    if ($createDb -eq "y" -or $createDb -eq "Y") {
        Write-Host "Dropping existing database..." -ForegroundColor Yellow
        $env:PGPASSWORD = $password
        dropdb -U postgres bloodflow_manager 2>&1 | Out-Null
        Write-Host "Creating new database..." -ForegroundColor Yellow
        createdb -U postgres bloodflow_manager
    }
} else {
    Write-Host "Creating database 'bloodflow_manager'..." -ForegroundColor Yellow
    $env:PGPASSWORD = $password
    createdb -U postgres bloodflow_manager
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Database created [OK]" -ForegroundColor Green
    } else {
        Write-Host "ERROR: Failed to create database. Check your password." -ForegroundColor Red
        exit 1
    }
}

# Set DATABASE_URL
$DATABASE_URL = "postgresql://postgres:$password@localhost:5432/bloodflow_manager"
$env:DATABASE_URL = $DATABASE_URL

Write-Host ""
Write-Host "DATABASE_URL set for current session:" -ForegroundColor Cyan
Write-Host $DATABASE_URL -ForegroundColor Gray
Write-Host ""

# Test connection
Write-Host "Testing database connection..." -ForegroundColor Yellow
$env:PGPASSWORD = $password
$testResult = psql -U postgres -d bloodflow_manager -c "SELECT version();" 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "Database connection successful [OK]" -ForegroundColor Green
} else {
    Write-Host "WARNING: Could not verify connection" -ForegroundColor Yellow
    Write-Host $testResult -ForegroundColor Red
}

Write-Host ""
Write-Host "=== Next Steps ===" -ForegroundColor Cyan
Write-Host "1. Run: npm run db:push    (to create database tables)" -ForegroundColor White
Write-Host "2. Run: npm run seed       (to add sample data)" -ForegroundColor White
Write-Host "3. Run: npm run dev        (to start the server)" -ForegroundColor White
Write-Host ""
Write-Host "Note: DATABASE_URL is set for this PowerShell session only." -ForegroundColor Yellow
Write-Host "To make it permanent, add it to your system environment variables." -ForegroundColor Yellow
Write-Host ""


























