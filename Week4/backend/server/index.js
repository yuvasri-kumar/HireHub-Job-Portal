import bcrypt from 'bcrypt'
import { createApp } from './app.js'
import { openDb, initializeDb } from './db.js'

const secret = process.env.JWT_SECRET
if (!secret || secret.length < 32) {
  throw new Error('JWT_SECRET must contain at least 32 characters. Set it in the root .env file.')
}

const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
const adminPassword = String(process.env.ADMIN_PASSWORD || '')
if (!adminEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail) || adminPassword.length < 12) {
  throw new Error('Set a valid ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters in the root .env file.')
}

const db = openDb()
try {
  await db.query('SELECT 1')
  await initializeDb(db)

  // The environment-controlled administrator is created or refreshed at startup.
  const adminHash = await bcrypt.hash(adminPassword, 12)
  await db.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
       SET name = EXCLUDED.name, password = EXCLUDED.password, role = 'admin'`,
    [process.env.ADMIN_NAME || 'HireHub Administrator', adminEmail, adminHash],
  )

  const port = Number(process.env.PORT || 4000)
  const server = createApp({
    db,
    secret,
    uploadDir: process.env.UPLOAD_DIR || 'server/uploads',
  }).listen(port, () => console.log(`HireHub API listening on http://localhost:${port}`))

  const shutdown = async () => {
    server.close(async () => {
      await db.end()
      process.exit(0)
    })
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
} catch (error) {
  await db.end()
  throw error
}
