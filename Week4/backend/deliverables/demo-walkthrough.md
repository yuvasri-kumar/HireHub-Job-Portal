# HireHub — Live Demo Walkthrough

**Target duration:** 4–6 minutes  
**Local URL:** http://localhost:4000  
**API health:** http://localhost:4000/api/health

## Before recording

- Start Docker Desktop.
- Copy `.env.example` to `.env` and set a strong `JWT_SECRET`, `DB_PASSWORD`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
- Run `docker compose up --build -d` and confirm both services are healthy with `docker compose ps`.
- Prepare one employer account, one seeker account, one job listing, and a small test resume (PDF/DOC/DOCX, 5 MB or less).
- Do not show real passwords or personal resume data in the recording.

## Walkthrough sequence

1. **Introduction (20–30 sec):** Explain that HireHub is a job board with seeker, employer, and administrator roles. Briefly show the home page and navigation.
2. **Employer journey (60 sec):** Log in as an employer, open the employer dashboard, create a job, use Bold / Italic / Heading / list controls in the rich-text description, and publish. Re-open the listing and show that the formatted description renders on the job details page.
3. **Seeker journey (60–90 sec):** Log in as a seeker, browse and open the job, fill in the application details, upload the prepared resume, and submit. Show the successful submission message or the application in the seeker dashboard.
4. **Admin journey (60–90 sec):** Log in with the admin credentials from `.env`. Show the admin statistics, switch between All statuses / Pending / Shortlisted / Rejected, change one application's status, and download its resume.
5. **Pagination (20–30 sec):** Open Find Jobs. Explain that the API returns page, total, limit, and totalPages metadata. Use Next, Previous, and a page number.
6. **Code structure and deployment (30–45 sec):** Show `frontend/`, `backend/server/`, `backend/database/`, `Dockerfile`, `docker-compose.yml`, `.env.example`, and `README.md`. Mention that PostgreSQL and resume storage use persistent Docker volumes.
7. **Close (15 sec):** Summarize the acceptance criteria and mention assumptions and future improvements from the reflection.

## Evidence checklist

- [ ] Employer role can create and edit a job.
- [ ] Formatted job description saves and renders.
- [ ] Seeker role can apply with a supported resume file.
- [ ] Uploaded resume is stored in the backend upload directory / Docker volume.
- [ ] Admin sees applications and filters by all four status choices.
- [ ] Admin status update persists after refresh.
- [ ] Job pagination controls work across pages.
- [ ] `docker compose ps` shows healthy app and database services.
- [ ] `/api/health` returns a healthy database connection.
