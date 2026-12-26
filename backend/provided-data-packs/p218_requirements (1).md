# Requirements: HireHub Job Portal

## Client brief
Build a mini job board with two user roles (employer and job seeker). Employers post jobs with a rich-text description; seekers browse and apply with a resume upload. Admin panel shows all applications per job with status filter.

## Users and roles
employer, job seeker, admin

## Functional requirements
1. JWT role auth
2. rich-text job description
3. resume upload to disk
4. applications per job with status filter
5. pagination
6. .env and Docker Compose

## Acceptance criteria
- Role-based auth (JWT)
- rich-text editor saves and renders correctly
- resume upload stored on disk
- admin panel filters by status
- pagination on job list
- deployed with `.env` and Docker Compose file.
