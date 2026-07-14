# Migration from PostgreSQL to MongoDB - Summary

This document summarizes the changes made to migrate the BloodFlow Manager project from PostgreSQL to MongoDB.

## Changes Made

### 1. Database Driver
- **Removed:** `pg` (PostgreSQL driver), `drizzle-orm`, `drizzle-zod`, `drizzle-kit`
- **Added:** `mongodb` (MongoDB native driver)

### 2. Database Connection (`server/db.ts`)
- Replaced PostgreSQL Pool connection with MongoDB Client
- Changed from `drizzle()` ORM to native MongoDB driver
- Added `connectDB()` function to initialize MongoDB connection
- Database name can be specified via `DATABASE_NAME` env var or defaults to `bloodflow_manager`

### 3. Schema Definitions (`shared/schema.ts`)
- Removed Drizzle ORM table definitions (`pgTable`, `serial`, `varchar`, etc.)
- Converted to MongoDB document interfaces (`Donor`, `BloodRequest`, `AdminUser`, `User`)
- Kept Zod validation schemas (unchanged)
- Added `_id?: ObjectId` fields for MongoDB document IDs
- Maintained `id?: number` fields for backward compatibility with API

### 4. Storage Layer (`server/storage.ts`)
- Completely rewrote all database queries from Drizzle ORM to MongoDB queries
- Replaced SQL queries with MongoDB collection operations:
  - `db.select().from()` → `collection.find()`
  - `db.insert().values()` → `collection.insertOne()`
  - `db.update().set()` → `collection.updateOne()`
  - `db.delete()` → `collection.deleteOne()`
- Added helper functions to convert MongoDB documents to API-compatible format
- Implemented ID conversion from ObjectId to numeric ID for API compatibility

### 5. Seed Script (`server/seed.ts`)
- Updated to use MongoDB `insertOne()` and `insertMany()` operations
- Removed Drizzle-specific insert operations
- Collections are created automatically on first insert

### 6. Server Initialization (`server/index.ts`)
- Added MongoDB connection initialization on server start
- Added error handling for database connection failures

### 7. Authentication (`server/auth.ts`)
- Updated `adminId` type from `number` to `string | number` to support MongoDB ObjectIds
- Token generation/verification updated accordingly

### 8. Configuration Files
- **Deleted:** `drizzle.config.ts` (no longer needed)
- **Updated:** `package.json`:
  - Removed PostgreSQL-related dependencies
  - Updated `db:push` script to be a no-op (MongoDB doesn't need schema migrations)

## Key Differences

### Schema Management
- **PostgreSQL:** Required explicit schema definitions and migrations
- **MongoDB:** Collections created automatically, no schema required

### ID System
- **PostgreSQL:** Used auto-incrementing serial IDs
- **MongoDB:** Uses ObjectId (24-character hex string)
- **Solution:** Added conversion layer to maintain numeric ID compatibility for API

### Query Syntax
- **PostgreSQL/Drizzle:** Type-safe SQL-like queries
- **MongoDB:** Document-based queries with operators (`$in`, `$regex`, `$or`, etc.)

### Data Types
- **PostgreSQL:** Strict typing (varchar, integer, boolean, timestamp)
- **MongoDB:** Flexible document structure (BSON types)

## Environment Variables

### Required
- `DATABASE_URL` - MongoDB connection string
  - Local: `mongodb://localhost:27017/bloodflow_manager`
  - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/bloodflow_manager`

### Optional
- `DATABASE_NAME` - Database name (defaults to `bloodflow_manager`)
- `PORT` - Server port (defaults to 5000)
- `NODE_ENV` - Environment mode

## Migration Steps for Existing Data

If you have existing PostgreSQL data, you'll need to:

1. Export data from PostgreSQL
2. Transform data format (if needed)
3. Import into MongoDB

**Note:** This migration guide focuses on code changes. Data migration is a separate process.

## Testing Checklist

- [ ] Database connection works
- [ ] Admin login works
- [ ] Donor CRUD operations work
- [ ] Donor search/filter works
- [ ] Blood request CRUD works
- [ ] Admin stats dashboard works
- [ ] Seed script populates data correctly

## Backward Compatibility

The API maintains backward compatibility:
- All endpoints return the same JSON structure
- Numeric IDs are still supported (converted from ObjectId)
- Request/response formats unchanged

## Performance Considerations

- MongoDB queries may perform differently than PostgreSQL
- Consider adding indexes for frequently queried fields:
  - `donors.bloodGroup`
  - `donors.city`
  - `donors.isAvailable`
  - `donors.donorId`
  - `bloodRequests.status`
  - `adminUsers.username`

## Future Improvements

1. Add MongoDB indexes for better query performance
2. Consider using Mongoose for schema validation (optional)
3. Implement proper ObjectId handling instead of numeric ID conversion
4. Add connection pooling configuration
5. Add MongoDB transaction support for complex operations

