# Complete Setup Guide for BloodFlow Manager

## Step-by-Step Database Setup

### Step 1: Install PostgreSQL

If PostgreSQL is not installed, you have two options:

#### Option A: Install PostgreSQL Locally (Recommended for Development)

1. **Download PostgreSQL:**
   - Visit: https://www.postgresql.org/download/windows/
   - Download the Windows installer
   - Run the installer and follow the setup wizard
   - **Important:** Remember the password you set for the `postgres` user
   - Default port is `5432` (keep this unless you have a conflict)

2. **Verify Installation:**
   ```powershell
   psql --version
   ```

#### Option B: Use Docker (Alternative)

If you have Docker installed:
```powershell
docker run --name bloodflow-postgres -e POSTGRES_PASSWORD=yourpassword -e POSTGRES_DB=bloodflow_manager -p 5432:5432 -d postgres:16
```

### Step 2: Create the Database

Once PostgreSQL is installed, create the database:

**Using psql command line:**
```powershell
# Connect to PostgreSQL (you'll be prompted for password)
psql -U postgres

# In psql, run:
CREATE DATABASE bloodflow_manager;

# Exit psql
\q
```

**Or using createdb command:**
```powershell
createdb -U postgres bloodflow_manager
```

### Step 3: Set DATABASE_URL Environment Variable

You need to set the `DATABASE_URL` environment variable. The format is:
```
postgresql://username:password@localhost:5432/database_name
```

#### For PowerShell (Current Session Only):
```powershell
$env:DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/bloodflow_manager"
```

#### For Permanent Setup (PowerShell Profile):
```powershell
# Add to your PowerShell profile
[System.Environment]::SetEnvironmentVariable('DATABASE_URL', 'postgresql://postgres:yourpassword@localhost:5432/bloodflow_manager', 'User')
```

#### For Windows System Environment Variables:
1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Go to "Advanced" tab → "Environment Variables"
3. Under "User variables", click "New"
4. Variable name: `DATABASE_URL`
5. Variable value: `postgresql://postgres:yourpassword@localhost:5432/bloodflow_manager`
6. Click OK on all dialogs
7. **Restart your terminal/PowerShell** for changes to take effect

### Step 4: Push Database Schema

After setting DATABASE_URL, create the database tables:

```powershell
npm run db:push
```

This will create all the necessary tables:
- `donors` - Blood donor information
- `blood_requests` - Blood request records
- `admin_users` - Admin user accounts
- `users` - Regular user accounts

### Step 5: Seed the Database (Optional but Recommended)

Populate the database with sample data:

```powershell
npm run seed
```

This creates:
- Default admin account (username: `admin`, password: `bloodlink2024`)
- 30 sample donor records

### Step 6: Start the Development Server

```powershell
npm run dev
```

The server will start on `http://localhost:5000`

---

## Quick Setup Script (After PostgreSQL is Installed)

If you've already installed PostgreSQL and know your credentials, you can run these commands:

```powershell
# 1. Set DATABASE_URL (replace with your actual password)
$env:DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/bloodflow_manager"

# 2. Create database (if not exists)
createdb -U postgres bloodflow_manager

# 3. Push schema
npm run db:push

# 4. Seed data
npm run seed

# 5. Start server
npm run dev
```

---

## Troubleshooting

### "psql: command not found"
- PostgreSQL is not installed or not in PATH
- Add PostgreSQL bin directory to your system PATH
- Default location: `C:\Program Files\PostgreSQL\16\bin`

### "password authentication failed"
- Check your PostgreSQL password
- Default user is `postgres`
- You can reset password in pgAdmin or via psql

### "database does not exist"
- Run: `createdb -U postgres bloodflow_manager`
- Or create it manually in pgAdmin

### "DATABASE_URL must be set"
- Make sure you've set the environment variable
- In PowerShell, verify with: `echo $env:DATABASE_URL`
- Restart terminal after setting system environment variables

### Connection refused on port 5432
- PostgreSQL service might not be running
- Start it from Services (services.msc) or:
  ```powershell
  # If installed via installer, start PostgreSQL service
  net start postgresql-x64-16
  ```

---

## Alternative: Using SQLite (For Quick Testing)

If you want to test without PostgreSQL, you would need to modify the database configuration, but this is not recommended for production. The project is designed for PostgreSQL.

---

## Verify Setup

After completing all steps, verify everything works:

1. Check database connection:
   ```powershell
   psql $env:DATABASE_URL -c "\dt"
   ```
   This should list all tables.

2. Check if server starts:
   ```powershell
   npm run dev
   ```
   Should see: "serving on port 5000"

3. Visit `http://localhost:5000` in your browser


























