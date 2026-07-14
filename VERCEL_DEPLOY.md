# Vercel deploy (Blood Bank)

1. Create free MongoDB Atlas cluster (M0) — usually no card needed.
2. Vercel → New Project → import `umar9991/Blood-bank` (Hobby, no card).
3. Set Environment Variables:
   - DATABASE_URL
   - DATABASE_NAME=bloodflow_manager
   - SESSION_SECRET=(long random string)
   - NODE_ENV=production
4. Deploy. Copy the URL (e.g. https://blood-bank-xxx.vercel.app).
5. Seed admin once (local with same DATABASE_URL):
   npm run seed
6. Put that URL on Samra site Humanity Indeed button / VITE_BLOODFLOW_URL.
