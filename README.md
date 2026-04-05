# Zorvyn Finance System

A small finance dashboard backend built with NestJS and SQLite. The project supports role-based access control, financial record CRUD, dashboard summary analytics, and token authentication.

## What this backend includes

- Role-based user management with `viewer`, `analyst`, and `admin`
- Financial records with amount, type, category, date, and optional note
- Record filtering by type, category, and date range
- Dashboard summary endpoint with totals, net balance, category totals, and recent activity
- JWT authentication using email-based login for demo purposes
- SQLite persistence using Prisma

## Roles and permissions

- `viewer`: read-only access to records
- `analyst`: view records and dashboard summaries
- `admin`: manage records and users

## Setup

```bash
npm install
```

By default the project runs with a local SQLite file. For custom storage, set:

```bash
set DATABASE_URL=file:./dev.db
```

## Run

```bash
npm run start:dev
```

After starting the app, open the Swagger UI at `http://localhost:3000/api`.

## Deployment

When deploying to Vercel or Render:
1. The `postinstall` and `build` scripts will automatically handle `prisma generate`.
2. Note that SQLite data will not persist across deployments on Vercel as it is a serverless environment. For persistent storage, consider using a hosted PostgreSQL database and changing the provider in `schema.prisma`.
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
