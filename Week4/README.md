# HireHub Job Portal — Week 4 Final Package

HireHub is a full-stack job board with separate job-seeker, employer, and administrator experiences. The repository is organized into two main application folders: `frontend/` and `backend/`. The root-level files provide environment configuration and Docker Compose startup.

## Final feature set

- **JWT authentication and role-based access:** seekers and employers can register; the administrator account is provisioned from the root `.env` file. Protected API routes enforce the user's role.
- **Employer job management:** employers can create, edit, and delete their own job listings.
- **Rich-text job descriptions:** the employer editor supports basic formatting. The API sanitizes submitted HTML before storing it, and job details render the saved description.
- **Job-seeker applications:** seekers can submit applicant details and a PDF, DOC, or DOCX resume (maximum 5 MB). Files are stored on disk using generated filenames.
- **Admin application review:** administrators can view all applications, filter by All / Pending / Shortlisted / Rejected, download resumes, and update application status.
- **Job pagination:** the job API returns page metadata and the UI provides Previous, Next, and page-number navigation.
- **PostgreSQL 16 and Docker Compose:** the app and database have separate services. Resume files and database data use persistent Docker volumes.

## Project structure

```text
HireHub/
├── frontend/                 # React + Vite application
├── backend/
│   ├── server/               # Express API, PostgreSQL layer, and tests
│   ├── database/             # PostgreSQL initialization data pack
│   ├── provided-data-packs/  # Original project requirements and schemas
│   └── deliverables/         # Presentation, demo walkthrough, and reflection
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Run the complete application with Docker Compose

**Requirements:** Docker Desktop with Docker Compose v2.

### 1. Create the environment file

PowerShell:

```powershell
Copy-Item .env.example .env
notepad .env
```

macOS / Linux:

```bash
cp .env.example .env
```

In `.env`, replace the placeholders with real values:

- `JWT_SECRET`: a random secret of at least 32 characters.
- `DB_PASSWORD`: a strong PostgreSQL password.
- `ADMIN_EMAIL`: the email address for the administrator account.
- `ADMIN_PASSWORD`: an administrator password of at least 12 characters.

Do not commit `.env`. Only `.env.example` belongs in Git.

### 2. Build and start

```bash
docker compose up --build -d
```

Check the service status:

```bash
docker compose ps
```

Open the application at **http://localhost:4000**. The API health endpoint is **http://localhost:4000/api/health** and should return `{"status":"ok","database":"connected"}` when the app can reach PostgreSQL.

View logs:

```bash
docker compose logs -f app
```

Stop the services:

```bash
docker compose down
```

The database and resume volumes are retained when you stop the services. To delete the local database and uploaded resumes as well, run `docker compose down -v`. This permanently deletes those local data volumes.

## First-use walkthrough

1. Sign in as administrator using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `.env`.
2. Create an employer account from **Sign up** using the Employer role.
3. Sign out, sign in as the employer, and post a job. Add a formatted description using the rich-text toolbar, then publish it.
4. Sign out, create a Job Seeker account, open the job, and submit an application with a resume file.
5. Sign in again as administrator. Open the Admin control panel and switch between All statuses, Pending, Shortlisted, and Rejected. Update a status and download the resume to verify access.
6. Open Find Jobs and use Previous, Next, and the page-number controls to review pagination. The API uses nine jobs per page by default.

The administrator is created or refreshed from the environment variables each time the backend starts. Do not use the example credentials in a public deployment.

## Run locally without Docker

**Requirements:** Node.js 22.13 or later and PostgreSQL 16 or later.

1. Create `.env` from `.env.example`.
2. Set `DB_HOST=localhost` in `.env` when PostgreSQL runs directly on your computer (not inside Compose).
3. Start PostgreSQL and make sure the configured database and user exist.
4. Install and start the backend:

```bash
cd backend
npm install
npm start
```

5. In a second terminal, install and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally **http://localhost:5173**). Vite proxies `/api` requests to `http://localhost:4000`.

## Tests and checks

Run the backend source-level acceptance checks:

```bash
cd backend
npm test
```

The tests check that the current code contains PostgreSQL schema/connection setup, JWT role guards, rich-text sanitization and rendering, disk-based resume uploads and download routes, admin status filtering, job pagination, and the required run files. These are source-level checks; they do not replace an end-to-end test against a running PostgreSQL database.

For an actual runtime check after Docker starts, verify:

- `docker compose ps` shows `db` and `app` healthy.
- `http://localhost:4000/api/health` reports a connected database.
- Complete the first-use walkthrough above, including one real resume upload and one admin status change.

## PostgreSQL data pack

The supplied `p218_schema_and_seed.sql` is retained in `backend/provided-data-packs/`. A PostgreSQL-compatible copy is loaded by Compose into the separate `p218` schema from `backend/database/01-p218-training-pack.sql`. The HireHub runtime tables are created independently by `backend/server/db.js` in the `public` schema. This keeps the supplied training data separate from the live application's own users, jobs, and applications.

PostgreSQL initialization scripts run only when the database volume is first created. If you change the initialization SQL and need it to run again, back up anything important and recreate the database volume with `docker compose down -v` before starting Compose again.

## Deployment and handoff notes

The package includes a Dockerfile, Compose definition, environment template, database initialization, persistent resume storage, a project README, a presentation deck, a demo walkthrough, and a one-page reflection. The Compose configuration is ready for local or self-hosted deployment. No public hosting provider or live URL is configured in this package; a public deployment still requires a Docker-capable host, domain/reverse proxy, HTTPS, production secrets, backups, and a smoke test on that host.

See `backend/deliverables/` for the Week 4 presentation and reflection materials.
