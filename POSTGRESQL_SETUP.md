# PostgreSQL Local Installation & Setup Guide

## Step 1: Download PostgreSQL

1. **Visit the official PostgreSQL download page:**
   - Go to: https://www.postgresql.org/download/windows/
   - Click on "Download the installer" (EnterpriseDB installer)

2. **Or direct download link:**
   - PostgreSQL 16.x for Windows x86-64: https://www.enterprisedb.com/downloads/postgres-postgresql-downloads
   - Select: **PostgreSQL 16.x** → **Windows x86-64** → Download

## Step 2: Install PostgreSQL

1. **Run the installer** (postgresql-16.x-windows-x64.exe)

2. **Installation Wizard Steps:**
   - **Installation Directory:** Keep default (`C:\Program Files\PostgreSQL\16`)
   - **Select Components:** Keep all checked (PostgreSQL Server, pgAdmin 4, Stack Builder, Command Line Tools)
   - **Data Directory:** Keep default (`C:\Program Files\PostgreSQL\16\data`)
   - **Password:** 
     - **IMPORTANT:** Set a password for the `postgres` superuser
     - **Remember this password!** You'll need it to connect to the database
     - Example: `bloodlink2024` (or use your own secure password)
   - **Port:** Keep default `5432`
   - **Advanced Options:** Keep default locale
   - **Pre Installation Summary:** Review and click Next
   - **Ready to Install:** Click Next
   - **Completing the Setup Wizard:** 
     - ✅ Check "Launch Stack Builder at exit" (optional, for additional tools)
     - Click Finish

3. **Post-Installation:**
   - PostgreSQL service should start automatically
   - pgAdmin 4 may open (you can close it for now)

## Step 3: Verify Installation

Open PowerShell and run:

```powershell
# Check PostgreSQL version
psql --version

# Or check if service is running
Get-Service -Name postgresql*
```

You should see the PostgreSQL version and the service should be "Running".

## Step 4: Add PostgreSQL to PATH (if needed)

If `psql` command is not recognized:

1. Find PostgreSQL bin directory (usually: `C:\Program Files\PostgreSQL\16\bin`)
2. Add it to your system PATH:
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to "Advanced" tab → "Environment Variables"
   - Under "System variables", find "Path" → Click "Edit"
   - Click "New" → Add: `C:\Program Files\PostgreSQL\16\bin`
   - Click OK on all dialogs
   - **Restart PowerShell** for changes to take effect

## Step 5: Create the Database

Once PostgreSQL is installed, run these commands:

```powershell
# Create the database (you'll be prompted for the postgres user password)
createdb -U postgres bloodflow_manager
```

**Note:** You'll be asked for the password you set during installation.

## Step 6: Set Up the Project

After creating the database, run these commands:

```powershell
# Set DATABASE_URL (replace YOUR_PASSWORD with the password you set during installation)
$env:DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/bloodflow_manager"

# Verify it's set
echo $env:DATABASE_URL

# Create database tables
npm run db:push

# Add sample data (optional but recommended)
npm run seed

# Start the development server
npm run dev
```

## Troubleshooting

### "psql: command not found"
- PostgreSQL bin directory is not in PATH
- Add `C:\Program Files\PostgreSQL\16\bin` to your system PATH (see Step 4)
- Restart PowerShell

### "password authentication failed"
- Double-check the password you're using
- Default username is `postgres`
- Make sure you're using the password you set during installation

### "database does not exist"
- Run: `createdb -U postgres bloodflow_manager`
- Make sure PostgreSQL service is running: `Get-Service postgresql*`

### "connection refused" or "could not connect"
- PostgreSQL service might not be running
- Start it: `net start postgresql-x64-16`
- Or from Services: Press `Win + R`, type `services.msc`, find "postgresql-x64-16", right-click → Start

### Port 5432 already in use
- Another PostgreSQL instance might be running
- Check: `netstat -ano | findstr :5432`
- Or change the port in PostgreSQL config (advanced)

## Quick Reference

**Default PostgreSQL Settings:**
- Username: `postgres`
- Port: `5432`
- Installation: `C:\Program Files\PostgreSQL\16`
- Data: `C:\Program Files\PostgreSQL\16\data`

**Common Commands:**
```powershell
# Connect to PostgreSQL
psql -U postgres

# List databases
psql -U postgres -l

# Create database
createdb -U postgres bloodflow_manager

# Drop database (if needed)
dropdb -U postgres bloodflow_manager
```

---

## After Installation

Once PostgreSQL is installed, let me know and I can help you:
1. Create the database
2. Set up the DATABASE_URL
3. Run the schema migration
4. Seed the database
5. Start the development server


























