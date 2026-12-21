# SplitEase Frontend

SplitEase is a responsive React workspace for managing shared expenses in INR. It is the frontend for the SplitEase MERN application submitted for the Frigga Cloud Software Developer Intern assessment.

[Backend repository](https://github.com/phutaneayush12-a22y/splitease-backend) · [API documentation](https://github.com/phutaneayush12-a22y/splitease-backend/blob/main/docs/API.md) · [Application screenshots](#application-screenshots)

## Problem statement

Roommates, travel groups, and friends often track shared costs in chats or spreadsheets. When people pay different amounts or share only some expenses, it becomes difficult to work out who owes whom and which repayments are still outstanding. SplitEase keeps those details in one shared group ledger.

## Application features

- Register, sign in, and open a dashboard of groups you belong to.
- Create groups and add registered members by email as the group creator.
- Record expenses with a payer, date, and selected participants. Use equal or custom shares and preview each person's amount.
- Search and filter group expenses. Edit or delete expenses you created.
- Review per-member balances and suggested repayments. Record full or partial payments made outside the app and view repayment history.

## Technology stack

React, TypeScript, React Router, React Context, Tailwind CSS, Lucide React, Vite, and the browser Fetch API.

## Frontend architecture

| Path | Responsibility |
| --- | --- |
| `src/pages/` | Login, registration, dashboard, and group workspace screens |
| `src/components/` | Shared UI and group, expense, balance, and settlement components |
| `src/routes/`, `src/layouts/` | Route definitions, authentication guard, and responsive page shells |
| `src/context/` | Session state and authentication actions |
| `src/hooks/` | Shared resource-loading and mutation hooks |
| `src/services/` | Typed API clients and shared HTTP handling |
| `src/types/`, `src/utils/` | API types, validation, INR conversions, and calendar-date helpers |
| `tests/` | Finance and validation tests |

### Component-specific custom hooks

Hooks live beside the page or component they support. `useDashboard` loads and filters groups, `useGroupDetails` coordinates tabs, dialogs, and ledger refreshes, and `useExpenseForm` manages validation and share previews. These hooks use `useResource` and `useMutation` for shared request state, while components render the interface and handle user interaction.

### Backend API integration

Typed service modules call the Express API under `/api/v1`. The shared Fetch client attaches the bearer token to protected requests and signals expired sessions on HTTP `401`. Auth Context restores sessions with `GET /auth/me`. The frontend converts INR inputs to integer paise, and the backend validates ledger changes and enforces group permissions.

## Installation and environment configuration

1. Install Node.js 24 or later and npm.
2. Set up and start the [SplitEase backend](https://github.com/phutaneayush12-a22y/splitease-backend#installation-and-environment-configuration).
3. From the frontend repository root, run `npm install` and copy `.env.example` to `.env` if you do not already have one.
4. Set `VITE_API_BASE_URL` to the API base URL. The local default is `http://localhost:5000/api/v1`. Set the backend's `FRONTEND_URL` to the exact Vite origin, typically `http://localhost:5173`. Restart Vite after changing frontend environment values.

## Run the frontend

```sh
npm run dev
```

Open the URL printed by Vite and register or sign in. To preview a local production build, run `npm run build` followed by `npm run preview`.

## Testing

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm test` | Run Node tests for money, split arithmetic, calendar dates, expense updates, repayment limits, and auth input |
| `npm run build` | Typecheck and create production assets in `dist/` |

The developer launched the application and exercised frontend workflows. Typecheck passed after the authentication redirect correction. A production build after that correction and the complete multi-account regression flow were not verified in that session.

## Known limitations

- The app requires a reachable backend. Group membership requires an existing account, and only the group creator can add members.
- Repayments are ledger records of external payments. The app does not move money.
- Static hosting needs a fallback to `index.html` for client-side routes and the production API URL at build time.

## Application screenshots

### Dashboard

![Group counts, search, and a membership card](screenshots/Screenshot%202026-12-21%20080313.png)

### Create a group

![Group creation dialog with a name and optional description](screenshots/Screenshot%202026-12-21%20080327.png)

### Group expenses

![Expense list with search, split-type filters, and group totals](screenshots/Screenshot%202026-12-21%20080339.png)

### Add an expense

![Expense form with payer, split type, participants, and share preview](screenshots/Screenshot%202026-12-21%20080358.png)

### Member balances

![Per-member breakdown of amounts owed and receivable](screenshots/Screenshot%202026-12-21%20080350.png)

### Settlements

![Suggested repayments, recording controls, and empty repayment history](screenshots/Screenshot%202026-12-21%20080410.png)

### Group members

![Member list with the group creator identified](screenshots/Screenshot%202026-12-21%20080419.png)

## AI Development Experience — CodeZero

The backend README records the five CodeZero-assisted development activities and their independent verification. [Development experience](https://github.com/phutaneayush12-a22y/splitease-backend#ai-development-experience--codezero)
