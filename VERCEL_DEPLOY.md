# Vercel deploy (Blood Bank) — fix 500 errors

## Required Environment Variables (Vercel → Settings → Environment Variables)

Add for **Production** + **Preview**, then **Redeploy**:

| Name | Example |
|------|---------|
| `DATABASE_URL` | `mongodb+srv://USER:PASS@cluster....mongodb.net/?retryWrites=true&w=majority` |
| `DATABASE_NAME` | `bloodflow_manager` |
| `SESSION_SECRET` | long random string |
| `NODE_ENV` | `production` |

Without `DATABASE_URL`, all APIs return 500.

## MongoDB Atlas (required for Vercel)

1. Atlas → **Network Access** → Add IP → **Allow Access from Anywhere** (`0.0.0.0/0`)
2. Atlas → **Database Access** → user with read/write
3. Copy connection string into `DATABASE_URL`

## After deploy — test

- Health: `https://YOUR-APP.vercel.app/api/health` → should show `{ "ok": true, "db": true }`
- Donors: `https://YOUR-APP.vercel.app/api/donors`

## Seed admin (once, from your PC)

```bash
# .env must use the SAME DATABASE_URL as Vercel
npm run seed
```

Default admin: `admin` / `bloodlink2024` — change after first login.
