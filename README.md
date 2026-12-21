# SplitEase Frontend

SplitEase is a shared expense workspace. Create groups, add registered members, and split expenses equally or by custom shares. Group members can check balances, review suggested repayments, and record full or partial payments made outside the app.

## Local setup

1. Install Node.js 24 or later and npm.
2. Start the sibling SplitEase backend with MongoDB. Set its `FRONTEND_URL` to the frontend origin, typically `http://localhost:5173`. See [backend setup](../backend/README.md).
3. Copy `.env.example` to `.env`. Set `VITE_API_BASE_URL` if the API is served anywhere other than `http://localhost:5000/api/v1`.
4. Run `npm install` and `npm run dev` from this directory. Open the Vite URL and register or sign in.

Use the exact frontend origin in the backend configuration if Vite chooses a different port. Restart Vite after changing environment variables.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite for local development |
| `npm run typecheck` | Check strict TypeScript |
| `npm test` | Run the finance and validation tests with Node's test runner |
| `npm run build` | Typecheck and build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |

## Architecture

- React and React Router render public authentication pages and a protected group workspace. Auth Context restores the stored bearer token through `GET /auth/me` and clears expired sessions on protected 401 responses.
- `src/services` contains typed endpoint clients on top of Fetch. Feature hooks handle requests, mutations and scoped state. Group details shares server balance rows between its summary, balance list, and settlement views.
- `src/utils` converts INR inputs to integer paise, compares minor-unit totals exactly, and preserves calendar dates. The backend validates all ledger changes.
- Tailwind CSS provides responsive styling and Lucide React supplies icons. Vite handles development and production builds.

## Limitations

The frontend requires a reachable backend. Members must have registered accounts, and the group creator adds them by email. Expense changes are available to the expense creator. Repayments are records of external transactions. A static host must route client-side paths to `index.html` and use the production API URL at build time.
