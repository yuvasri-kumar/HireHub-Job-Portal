# API specification: HireHub Job Portal

Roles: employer, job seeker, admin. Base path `/api/v1`. JSON; errors as RFC 7807 problem details; bearer token auth.

## Workflow endpoints
| Method and path | Purpose |
|---|---|
| `POST /auth/login` |  |
| `GET /jobs?page=` |  |
| `POST /jobs/{id}/applications (multipart)` |  |
| `GET /jobs/{id}/applications?status=` |  |

## Resource endpoints
| Resource | Endpoints | Writable fields |
|---|---|---|
| users | `GET/POST /users`, `GET/PATCH/DELETE /users/{user_id}` | full_name, email, role |
| jobs | `GET/POST /jobs`, `GET/PATCH/DELETE /jobs/{job_id}` | employer_id, title, description_html, location, posted_on |
| applications | `GET/POST /applications`, `GET/PATCH/DELETE /applications/{application_id}` | job_id, seeker_id, resume_path, status |
