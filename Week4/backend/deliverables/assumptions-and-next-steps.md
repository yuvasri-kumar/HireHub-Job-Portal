# Project Assumptions and Next Steps

## Assumptions recorded

- A person may register as either a job seeker or an employer. Public registration cannot create an administrator account.
- The administrator account is managed through `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the root environment file.
- Application statuses are limited to Pending, Shortlisted, and Rejected; the Admin UI adds an All statuses filter.
- Resume uploads are limited to PDF, DOC, or DOCX files up to 5 MB. The server checks the extension and file signature, then stores the file under a generated filename.
- Rich-text formatting is limited to a small allowlist of safe HTML tags. The backend sanitizes descriptions before saving them.
- Job search pagination defaults to nine results per page and caps the page size at 24.
- The supplied P218 training data is imported into its own `p218` schema. HireHub's operational tables are created separately in the default `public` schema.
- Docker Compose is the repeatable deployment target included in this package. A public domain/hosting account was not supplied as part of the project inputs.

## What I would do with more time

- Add automated end-to-end tests that launch a disposable PostgreSQL database and exercise all user journeys through the browser.
- Add email verification, password reset, account lockout/rate limiting, and secure HttpOnly cookie-based sessions.
- Add employer ownership review, job moderation, audit history for application status changes, and CSV export for the admin.
- Add virus scanning and content inspection for uploaded resumes, configurable file retention, and backup/restore procedures.
- Add production observability, structured logs, CI checks, dependency scanning, and deployment to a managed host with HTTPS and a custom domain.
- Improve accessibility testing and add responsive visual regression tests for the most important screens.
