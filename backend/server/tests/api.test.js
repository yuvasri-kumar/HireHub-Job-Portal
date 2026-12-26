import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import request from 'supertest'
import { createApp } from '../app.js'
import { openDb, seed } from '../db.js'

const dir = mkdtempSync(join(tmpdir(), 'hirehub-'))
const db = openDb(':memory:')
seed(db)
const api = request(createApp({ db, secret: 'test-secret', uploadDir: dir }))
after(() => rmSync(dir, { recursive: true, force: true }))

const login = async (email) => ({ Authorization: `Bearer ${(await api.post('/api/auth/login').send({ email, password: 'demo123' })).body.token}` })
const job = { title: 'QA Engineer', company: 'Acme', location: 'Chennai', type: 'Full-time', category: 'Engineering', description: '<p><b>Test</b><script>x()</script></p>' }
const pdf = Buffer.from('%PDF-1.4 test')

test('register and login', async () => {
  const account = { name: 'New User', email: 'new@x.com', password: 'secret1', role: 'seeker' }
  await api.post('/api/auth/register').send(account).expect(201)
  await api.post('/api/auth/register').send(account).expect(409)
  assert.match(db.prepare('SELECT password FROM users WHERE email=?').get(account.email).password, /^\$2/)
  await api.post('/api/auth/login').send(account).expect(200)
  await api.post('/api/auth/login').send({ ...account, password: 'wrong' }).expect(401)
  await api.post('/api/auth/login').send({ ...account, role: 'employer' }).expect(403)
  await api.get('/api/auth/me').expect(401)
  await api.get('/api/auth/me').set(await login('seeker@demo.com')).expect(200)
})

test('job create, search, edit, delete', async () => {
  const boss = await login('employer@demo.com')
  await api.post('/api/jobs').set(await login('seeker@demo.com')).send(job).expect(403)
  await api.post('/api/jobs').set(boss).send({}).expect(400)
  const { body } = await api.post('/api/jobs').set(boss).send(job).expect(201)
  assert.equal(body.description, '<p><b>Test</b></p>')
  assert.equal((await api.get('/api/jobs?q=qa&loc=chen')).body.length, 1)
  await api.get(`/api/jobs/${body.id}`).expect(200)
  await api.put(`/api/jobs/${body.id}`).set(boss).send({ ...job, title: 'SDET' }).expect(200)
  assert.ok((await api.get('/api/employer/jobs').set(boss)).body.some((j) => j.title === 'SDET'))
  await api.delete(`/api/jobs/${body.id}`).set(boss).expect(204)
  await api.get(`/api/jobs/${body.id}`).expect(404)
})

test('apply once, manage status, download resume', async () => {
  const seeker = await login('seeker@demo.com'), boss = await login('employer@demo.com')
  const send = (name, data) => api.post('/api/jobs/1/applications').set(seeker)
    .field('fullName', 'Demo Seeker').field('dateOfBirth', '2002-05-10')
    .field('phone', '+91 9876543210').field('address', '12 Main Road, Chennai')
    .attach('resume', data, name)
  await send('cv.txt', pdf).expect(400)
  await send('fake.pdf', Buffer.from('hello')).expect(400)
  const { body } = await send('cv.pdf', pdf).expect(201)
  await send('cv.pdf', pdf).expect(409)
  assert.equal(readdirSync(dir).length, 1)
  await api.patch(`/api/applications/${body.id}`).set(boss).send({ status: 'Shortlisted' }).expect(200)
  assert.equal((await api.get('/api/applications?status=Shortlisted').set(boss)).body.length, 1)
  assert.equal((await api.get('/api/applications?status=Rejected').set(boss)).body.length, 0)
  const seekerApplications = (await api.get('/api/applications').set(seeker)).body
  assert.equal(seekerApplications[0].status, 'Shortlisted')
  assert.equal(seekerApplications[0].fullName, 'Demo Seeker')
  assert.equal(seekerApplications[0].address, '12 Main Road, Chennai')
  await api.get(`/api/applications/${body.id}/resume`).set(boss).expect(200)
  await api.get(`/api/applications/${body.id}/resume`).expect(401)
})
