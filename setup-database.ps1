# BloodFlow Manager - Database Setup Script
# This script sets up PostgreSQL using Docker and configures the database

Write-Host "=== BloodFlow Manager Database Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if Docker is running
Write-Host "Checking Docker..." -ForegroundColor Yellow
docker ps | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Docker is not running. Please start Docker Desktop and try again." -ForegroundColor Red
    exit 1
}
Write-Host "Docker is running [OK]" -ForegroundColor Green
Write-Host ""

# Check if container already exists
$containerExists = docker ps -a --filter "name=bloodflow-postgres" --format "{{.Names}}"
if ($containerExists -eq "bloodflow-postgres") {
    Write-Host "PostgreSQL container already exists." -ForegroundColor Yellow
    $running = docker ps --filter "name=bloodflow-postgres" --format "{{.Names}}"
    if ($running -eq "bloodflow-postgres") {
        Write-Host "Container is already running [OK]" -ForegroundColor Green
    } else {
        Write-Host "Starting existing container..." -ForegroundColor Yellow
        docker start bloodflow-postgres
        Start-Sleep -Seconds 3
    }
} else {
    Write-Host "Creating PostgreSQL container..." -ForegroundColor Yellow
    docker run --name bloodflow-postgres -e POSTGRES_PASSWORD=bloodlink2024 -e POSTGRES_DB=bloodflow_manager -p 5432:5432 -d postgres:16
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "PostgreSQL container created [OK]" -ForegroundColor Green
        Write-Host "Waiting for PostgreSQL to start..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    } else {
        Write-Host "ERROR: Failed to create container" -ForegroundColor Red
        exit 1
    }
}

# Set DATABASE_URL
$DATABASE_URL = "postgresql://postgres:bloodlink2024@localhost:5432/bloodflow_manager"
$env:DATABASE_URL = $DATABASE_URL

Write-Host ""
Write-Host "DATABASE_URL set for current session:" -ForegroundColor Cyan
Write-Host $DATABASE_URL -ForegroundColor Gray
Write-Host ""

# Test connection
Write-Host "Testing database connection..." -ForegroundColor Yellow
docker exec bloodflow-postgres psql -U postgres -d bloodflow_manager -c "SELECT version();" | Out-Null
if ($LASTEXITCODE -eq 0) {
    Write-Host "Database connection successful [OK]" -ForegroundColor Green
} else {
    Write-Host "WARNING: Could not verify connection, but container is running" -ForegroundColor Yellow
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
