```markdown
# Wagon Manager — Frontend skeleton

This is a minimal frontend skeleton for the Wagon Manager backend.

Stack:
- React + TypeScript
- Vite
- MUI (Material UI)
- React Query (TanStack Query)
- Axios

Development:
1. Install
   npm install

2. Run dev server
   npm run dev

   Vite dev server listens on http://localhost:5173 and proxies `/api` to `http://localhost:8090` (adjust vite.config.ts if your backend runs elsewhere).

3. Build
   npm run build
   npm run preview

Features included:
- Wagons table with server-side pagination and search (uses `/api/v1/wagon`).
- Drawer with wagon inventory (uses `/api/v1/wagon/{uuid}/inventory`).
- Audit table requesting `/api/v1/audit/wagon/{uuid}` or `/api/v1/audit/item/{uuid}`.

Notes:
- Make sure backend endpoints match the API paths used in `src/api/api.ts`.
- For development CORS issues, the Vite proxy is set up; for production, serve built static files from your Spring Boot app or host separately.
- This skeleton focuses on core UX and can be extended: sorting, filtering, authentication, better error handling, infinite scroll, keyset pagination, etc.
```