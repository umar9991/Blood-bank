# Manual Database Setup Steps

## Option 1: Using Docker (Easiest)

### Step 1: Start Docker Desktop
- Open Docker Desktop application
- Wait until it shows "Docker Desktop is running"

### Step 2: Run these commands in PowerShell:

```powershell
# Create and start PostgreSQL container
docker run --name bloodflow-postgres -e POSTGRES_PASSWORD=bloodlink2024 -e POSTGRES_DB=bloodflow_manager -p 5432:5432 -d postgres:16

# Set DATABASE_URL for this session
$env:DATABASE_URL="postgresql://postgres:bloodlink2024@localhost:5432/bloodflow_manager"

# Create database tables
npm run db:push

# Add sample data
npm run seed

# Start the development server
npm run dev
```

---

## Option 2: Install PostgreSQL Locally

### Step 1: Download and Install PostgreSQL
1. Visit: https://www.postgresql.org/download/windows/
2. Download PostgreSQL 16.x installer
3. Run installer:
   - Keep default port: `5432`
   - **Remember the password** you set for `postgres` user
   - Complete installation

### Step 2: Create Database
```powershell
# Create the database (you'll be prompted for password)
createdb -U postgres bloodflow_manager
```

### Step 3: Set DATABASE_URL and Setup
```powershell
# Set DATABASE_URL (replace YOUR_PASSWORD with your actual password)
$env:DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/bloodflow_manager"

# Create database tables
npm run db:push

# Add sample data
npm run seed

# Start the development server
npm run dev
```

---

## Quick Commands Summary

After database is ready, run these in order:

```powershell
# 1. Set DATABASE_URL (adjust password if needed)
$env:DATABASE_URL="postgresql://postgres:bloodlink2024@localhost:5432/bloodflow_manager"

# 2. Create tables
npm run db:push

# 3. Add sample data
npm run seed

# 4. Start server
npm run dev
```

---

## Verify Setup

After running `npm run dev`, you should see:
```
serving on port 5000
```

Then visit: http://localhost:5000


























