import pg from 'pg'

const { Pool } = pg

export function openDb() {
  const password = process.env.DB_PASSWORD
  if (!password) {
    throw new Error('DB_PASSWORD is required. Copy .env.example to .env and set a database password.')
  }

  return new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || 'hirehub',
    user: process.env.DB_USER || 'hirehub',
    password,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  })
}

export async function initializeDb(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role VARCHAR(20) NOT NULL CHECK (role IN ('seeker', 'employer', 'admin')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id BIGSERIAL PRIMARY KEY,
      employer_id BIGINT NOT NULL REFERENCES users(id),
      title VARCHAR(150) NOT NULL,
      company VARCHAR(150) NOT NULL,
      location VARCHAR(150) NOT NULL,
      type VARCHAR(30) NOT NULL,
      salary VARCHAR(100) NOT NULL DEFAULT 'Not disclosed',
      category VARCHAR(100) NOT NULL,
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      color VARCHAR(20) NOT NULL DEFAULT '#6D3FF0',
      description TEXT NOT NULL,
      posted_label TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS applications (
      id BIGSERIAL PRIMARY KEY,
      job_id BIGINT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
      seeker_id BIGINT NOT NULL REFERENCES users(id),
      resume_file TEXT NOT NULL,
      resume_name TEXT NOT NULL,
      full_name VARCHAR(100) NOT NULL,
      date_of_birth DATE NOT NULL,
      phone VARCHAR(20) NOT NULL,
      address VARCHAR(500) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'Shortlisted', 'Rejected')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (job_id, seeker_id)
    );

    CREATE INDEX IF NOT EXISTS idx_jobs_created ON jobs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
    CREATE INDEX IF NOT EXISTS idx_applications_job ON applications(job_id);
    CREATE INDEX IF NOT EXISTS idx_applications_seeker ON applications(seeker_id);
  `)
}
