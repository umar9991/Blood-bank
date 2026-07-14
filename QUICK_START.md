# Quick Start - Database Setup

## PostgreSQL is Not Installed

You need to install PostgreSQL first. Here are your options:

### Option 1: Install PostgreSQL (Recommended)

1. **Download PostgreSQL 16:**
   - Visit: https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Download PostgreSQL 16.x for Windows x86-64
   - Run the installer

2. **During Installation:**
   - Keep default port: `5432`
   - **Remember the password** you set for the `postgres` user
   - Complete the installation

3. **After Installation, come back and run:**
   ```powershell
   # Set your database URL (replace YOUR_PASSWORD with the password you set)
   $env:DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/bloodflow_manager"
   
   # Create the database
   createdb -U postgres bloodflow_manager
   
   # Set up the schema
   npm run db:push
   
   # Add sample data
   npm run seed
   
   # Start the server
   npm run dev
   ```

### Option 2: Use Docker (If You Have Docker)

```powershell
# Start PostgreSQL in Docker
docker run --name bloodflow-postgres -e POSTGRES_PASSWORD=bloodlink2024 -e POSTGRES_DB=bloodflow_manager -p 5432:5432 -d postgres:16

# Set DATABASE_URL
$env:DATABASE_URL="postgresql://postgres:bloodlink2024@localhost:5432/bloodflow_manager"

# Set up the schema
npm run db:push

# Add sample data
npm run seed

# Start the server
npm run dev
```

### Option 3: Use a Cloud Database (Free Options)

- **Supabase** (Free tier): https://supabase.com
- **Neon** (Free tier): https://neon.tech
- **Railway** (Free tier): https://railway.app

After creating a database, use the connection string they provide as your `DATABASE_URL`.

---

## After Installing PostgreSQL

Once PostgreSQL is installed, I can help you complete the setup automatically. Just let me know when it's installed!


























