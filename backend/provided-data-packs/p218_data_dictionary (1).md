# Data dictionary: HireHub Job Portal

All data is synthetic (seeded generator), created for training. Names, companies and figures are fictional.

## Files
- `p218_requirements.md`
- `p218_schema_and_seed.sql`
- `p218_api_spec.md`

## users (60 rows)
| Column | Type | Example | Links to |
|---|---|---|---|
| user_id | text | U0001 |  |
| full_name | text | Tara Chawla |  |
| email | text | user1@example.com |  |
| role | text | seeker |  |

## jobs (35 rows)
| Column | Type | Example | Links to |
|---|---|---|---|
| job_id | text | J0001 |  |
| employer_id | text | U0022 | users.user_id |
| title | text | QA Engineer |  |
| description_html | text | <p>Build and ship features.</p><ul><li>2 |  |
| location | text | Chennai |  |
| posted_on | date | 2026-09-15 |  |

## applications (140 rows)
| Column | Type | Example | Links to |
|---|---|---|---|
| application_id | text | AP0001 |  |
| job_id | text | J0021 | jobs.job_id |
| seeker_id | text | U0034 | users.user_id |
| resume_path | text | uploads/resume_1.pdf |  |
| status | text | rejected |  |
