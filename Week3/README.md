# HireHub Job Portal — Week 3

The project is separated into two main folders inside this ZIP:

- `frontend/` — React + Vite user interface (job seeker, employer and admin screens)
- `backend/` — Node.js + Express API, PostgreSQL database layer, tests and supplied data pack

Root-level files contain Docker Compose, Dockerfile and environment configuration.

## Run with Docker Compose (recommended)

1. Install Docker Desktop and start it.
2. Copy `.env.example` to `.env` in this root folder.
3. Set a strong `JWT_SECRET` and `DB_PASSWORD` in `.env`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the admin login.
4. Run:

```bash
docker compose up --build -d
```

5. Open `http://localhost:4000`.

Stop with `docker compose down`. To also delete the local database volume, use `docker compose down -v` (this permanently deletes the local database data).

## Run locally without Docker

Requirements: Node.js 22.13+, PostgreSQL 16+.

### Backend

```bash
cd backend
npm install
```

Configure the root `.env` file using `.env.example`, then from the project root run:

```bash
cd backend
npm start
```

### Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` requests to `http://localhost:4000`. Keep the backend running.

## Tests

```bash
cd backend
npm test
```

## Main Week 3 features

- Separate admin dashboard and role-based access
- Application filters: All, Pending, Shortlisted and Rejected
- Admin can update application status and access uploaded resumes
- Job-list pagination with Previous, Next and page numbers
- PostgreSQL persistence and Docker Compose setup

## Environment

See `.env.example`. Do not commit `.env` or real credentials.

## Supplied data pack

Original supplied data-pack files are retained in `backend/provided-data-packs/`. The isolated P218 training schema import is in `database/01-p218-training-pack.sql` and is mounted by Docker Compose on first database initialization.
