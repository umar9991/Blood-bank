# MongoDB Setup Guide for BloodFlow Manager

This project has been migrated from PostgreSQL to MongoDB. Follow these steps to set up MongoDB.

## Prerequisites

- **Node.js** (v20 or higher)
- **MongoDB** (v6.0 or higher) - Can be local or remote (MongoDB Atlas)

## MongoDB Setup Options

### Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

1. **Create a free MongoDB Atlas account:**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for a free account
   - Create a free cluster (M0 Sandbox)

2. **Get your connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<database>` with `bloodflow_manager` (or keep default)

3. **Set DATABASE_URL:**
   ```powershell
   $env:DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/bloodflow_manager?retryWrites=true&w=majority"
   ```

### Option 2: Local MongoDB Installation

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Download MongoDB Community Server for Windows
   - Run the installer

2. **Start MongoDB Service:**
   ```powershell
   # MongoDB usually starts automatically as a Windows service
   # Verify it's running:
   Get-Service -Name MongoDB
   ```

3. **Set DATABASE_URL:**
   ```powershell
   $env:DATABASE_URL="mongodb://localhost:27017/bloodflow_manager"
   ```

### Option 3: Docker (If you have Docker)

```powershell
# Run MongoDB in Docker
docker run --name bloodflow-mongodb -p 27017:27017 -d mongo:7

# Set DATABASE_URL
$env:DATABASE_URL="mongodb://localhost:27017/bloodflow_manager"
```

## Project Setup Steps

### 1. Install Dependencies

```powershell
npm install
```

### 2. Set Environment Variables

**For PowerShell (Current Session):**
```powershell
$env:DATABASE_URL="mongodb://localhost:27017/bloodflow_manager"
# Or for MongoDB Atlas:
# $env:DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/bloodflow_manager"
```

**For Permanent Setup (PowerShell Profile):**
```powershell
[System.Environment]::SetEnvironmentVariable('DATABASE_URL', 'mongodb://localhost:27017/bloodflow_manager', 'User')
```

**For Windows System Environment Variables:**
1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Go to "Advanced" tab → "Environment Variables"
3. Under "User variables", click "New"
4. Variable name: `DATABASE_URL`
5. Variable value: Your MongoDB connection string
6. Click OK and restart your terminal

### 3. Seed the Database (Optional but Recommended)

```powershell
npm run seed
```

This will create:
- Default admin account:
  - Username: `admin`
  - Password: `bloodlink2024`
- 30 sample donor records

### 4. Start the Development Server

```powershell
npm run dev
```

The application will start on **port 5000** (or the port specified in the `PORT` environment variable).

Access the application at: `http://localhost:5000`

## Important Notes

### Database Schema Migration

- **No schema migrations needed!** MongoDB creates collections automatically when you insert data
- The `db:push` command is now a no-op (MongoDB doesn't require schema definitions)
- Collections are created automatically: `donors`, `bloodRequests`, `adminUsers`

### ID Handling

- MongoDB uses `ObjectId` for document IDs
- The code maintains backward compatibility by converting ObjectIds to numeric IDs for API responses
- Internal MongoDB operations use `_id` (ObjectId)
- API responses include both `_id` and `id` (numeric) for compatibility

### Connection String Format

**Local MongoDB:**
```
mongodb://localhost:27017/database_name
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
```

**With Authentication:**
```
mongodb://username:password@host:port/database_name
```

## Troubleshooting

### "MongoServerError: Authentication failed"
- Check your username and password in the connection string
- For MongoDB Atlas, ensure your IP is whitelisted in Network Access

### "MongoServerError: connection refused"
- Ensure MongoDB service is running
- Check if MongoDB is listening on port 27017: `netstat -ano | findstr :27017`

### "DATABASE_URL must be set"
- Make sure you've set the environment variable
- Verify with: `echo $env:DATABASE_URL` (PowerShell)
- Restart your terminal after setting system environment variables

### Connection Timeout
- Check your network connection
- For MongoDB Atlas, verify your IP is whitelisted
- Check firewall settings

## Differences from PostgreSQL Version

1. **No Schema Migrations**: MongoDB doesn't require schema definitions
2. **Dynamic Schema**: Collections are created automatically
3. **Document-Based**: Data stored as JSON-like documents instead of rows
4. **No Joins**: MongoDB uses embedded documents or application-level joins
5. **Flexible Queries**: Uses MongoDB query operators (`$in`, `$regex`, etc.)

## Default Admin Credentials

After seeding the database:
- **Username:** `admin`
- **Password:** `bloodlink2024`

⚠️ **Important:** Change the default admin password in production!

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm start` - Start the production server
- `npm run check` - Type check the TypeScript code
- `npm run seed` - Seed the database with sample data
- `npm run db:push` - No-op (MongoDB doesn't need schema migrations)

## MongoDB Collections

The application uses these collections:
- `donors` - Blood donor information
- `bloodRequests` - Blood request records
- `adminUsers` - Admin user accounts

## Next Steps

1. Set up MongoDB (choose one of the options above)
2. Set `DATABASE_URL` environment variable
3. Run `npm run seed` to populate sample data
4. Run `npm run dev` to start the server
5. Visit `http://localhost:5000` in your browser

