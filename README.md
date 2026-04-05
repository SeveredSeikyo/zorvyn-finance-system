# Zorvyn Finance System

A small finance dashboard backend built with NestJS and SQLite. The project supports role-based access control, financial record CRUD, dashboard summary analytics, and token authentication.

## What this backend includes

- Role-based user management with `viewer`, `analyst`, and `admin`
- Financial records with amount, type, category, date, and optional note
- Record filtering by type, category, and date range
- Dashboard summary endpoint with totals, net balance, category totals, and recent activity
- JWT authentication using email-based login for demo purposes
- SQLite persistence using Prisma and `better-sqlite3`

## Roles and permissions

- `viewer`: read-only access to records
- `analyst`: view records and dashboard summaries
- `admin`: manage records and users

## Setup

```bash
npm install
```

By default the project runs with an in-memory SQLite adapter. For persistent local storage, set:

```bash
set DATABASE_URL=./dev.db
```

## Run

```bash
npm run start:dev
```

After starting the app, open the Swagger UI at `http://localhost:3000/api`.

## API endpoints

- `POST /auth/login` — login with `{ "email": "user@example.com" }`
- `GET /records` — list records
- `GET /records/:id` — retrieve a record
- `POST /records` — create record (`admin` only)
- `PATCH /records/:id` — update record (`admin` only)
- `DELETE /records/:id` — delete record (`admin` only)
- `GET /dashboard/summary` — dashboard analytics (`admin` and `analyst`)
- `POST /users` — create a user (`admin` only)
- `GET /users` — list users (`admin` only)

## Validation and error handling

- Uses NestJS validation pipe for request body validation
- Returns 401 for unauthenticated requests and 403 for unauthorized roles
- Protects invalid record data and missing required fields

## Build

```bash
npm run build
```

## Notes

This implementation is intentionally simple and focused on backend structure, access control, and SQLite persistence. Authentication is intentionally minimal for demo use.
