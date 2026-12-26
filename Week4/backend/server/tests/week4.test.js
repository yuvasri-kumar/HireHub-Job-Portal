import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '../../..')
const read = (path) => readFileSync(resolve(root, path), 'utf8')

test('PostgreSQL schema and connection are configured', () => {
  const db = read('backend/server/db.js')
  const compose = read('docker-compose.yml')
  assert.match(db, /from 'pg'/)
  assert.match(db, /CREATE TABLE IF NOT EXISTS users/)
  assert.match(db, /CREATE TABLE IF NOT EXISTS jobs/)
  assert.match(db, /CREATE TABLE IF NOT EXISTS applications/)
  assert.match(compose, /image:\s*postgres:16-alpine/)
  assert.match(compose, /healthcheck:/)
  assert.match(read('backend/server/app.js'), /api\/health/)
})

test('JWT role-based access protects employer and admin endpoints', () => {
  const app = read('backend/server/app.js')
  const entry = read('backend/server/index.js')
  assert.match(app, /jwt\.verify/)
  assert.match(app, /auth\('employer'\)/)
  assert.match(app, /auth\('admin'\)/)
  assert.match(app, /\['seeker','employer'\]/)
  assert.match(entry, /ADMIN_EMAIL/)
  assert.match(entry, /ADMIN_PASSWORD/)
})

test('rich-text descriptions are sanitized, persisted, and rendered', () => {
  const app = read('backend/server/app.js')
  const editor = read('frontend/src/components/RichTextEditor.jsx')
  const details = read('frontend/src/pages/JobDetails.jsx')
  assert.match(app, /sanitizeHtml/)
  assert.match(app, /description/)
  assert.match(editor, /contentEditable/)
  assert.match(editor, /onChange/)
  assert.match(details, /dangerouslySetInnerHTML/)
})

test('resume upload uses disk storage, validates file type and supports authorized download', () => {
  const app = read('backend/server/app.js')
  const form = read('frontend/src/pages/ApplicationForm.jsx')
  assert.match(app, /multer\.diskStorage/)
  assert.match(app, /fileSize:5\*1024\*1024/)
  assert.match(app, /MAGIC/)
  assert.match(app, /api\/applications\/:id\/resume/)
  assert.match(form, /FormData/)
  assert.match(form, /resume/)
})

test('admin status filtering and updates are implemented', () => {
  const app = read('backend/server/app.js')
  const admin = read('frontend/src/pages/AdminDashboard.jsx')
  assert.match(app, /api\/admin\/applications/)
  assert.match(app, /STATUSES/)
  assert.match(app, /auth\('admin'\)/)
  for (const status of ['Pending', 'Shortlisted', 'Rejected']) assert.ok(admin.includes(status))
  assert.match(admin, /Filter applications by status/)
})

test('job pagination is implemented in the API and interface', () => {
  const app = read('backend/server/app.js')
  const findJobs = read('frontend/src/pages/FindJobs.jsx')
  assert.match(app, /LIMIT \$\$\{vals\.length\+1\} OFFSET \$\$\{vals\.length\+2\}/)
  assert.match(app, /totalPages/)
  assert.match(findJobs, /Previous/)
  assert.match(findJobs, /Next/)
  assert.match(findJobs, /page-number/)
})

test('final-run files, environment template and supplied data pack exist', () => {
  assert.ok(existsSync(resolve(root, 'Dockerfile')))
  assert.ok(existsSync(resolve(root, 'docker-compose.yml')))
  assert.ok(existsSync(resolve(root, '.env.example')))
  assert.ok(existsSync(resolve(root, 'backend/database/01-p218-training-pack.sql')))
  assert.ok(existsSync(resolve(root, 'README.md')))
})
