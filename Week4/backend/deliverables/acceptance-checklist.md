# Week 4 Acceptance Checklist — HireHub

| Client acceptance criterion | Implementation location | Package check |
|---|---|---|
| Role-based authentication with JWT | `backend/server/app.js`, `backend/server/index.js`, `frontend/src/context/AuthContext.jsx` | Role guards and admin provisioning source checks pass |
| Rich-text editor saves and renders | `frontend/src/components/RichTextEditor.jsx`, `backend/server/app.js`, `frontend/src/pages/JobDetails.jsx` | Sanitization/editor/render source check passes |
| Resume upload stored on disk | `frontend/src/pages/ApplicationForm.jsx`, `backend/server/app.js` | Disk storage, file-size/type validation, and authorized download source check passes |
| Admin filters applications by status | `frontend/src/pages/AdminDashboard.jsx`, `backend/server/app.js` | All / Pending / Shortlisted / Rejected code paths checked |
| Job list pagination | `frontend/src/pages/FindJobs.jsx`, `backend/server/app.js` | LIMIT/OFFSET, totalPages, Previous/Next/page-number controls checked |
| `.env` and Docker Compose | `.env.example`, `.gitignore`, `Dockerfile`, `docker-compose.yml` | Run/deployment configuration files included; `.env` itself is excluded |
| README, presentation, and reflection | `README.md`, `backend/deliverables/` | Included in this final package |

## Verification result

- Backend source-level acceptance checks: **7 passed, 0 failed**.
- JavaScript syntax checks for backend entry, API, and database modules: **passed**.
- Reflection PDF: **one A4 page; rendered and inspected**.
- Presentation: **9 slides; exported to PDF and visually inspected**.
- Docker image build, PostgreSQL runtime integration, browser-based end-to-end testing, public hosting, and the recorded voice demo still need to be run by the project owner in an environment with Docker and npm registry access.
