import { randomBytes } from 'node:crypto'
import bcrypt from 'bcrypt'
import { createApp } from './app.js'
import { openDb, initializeDb } from './db.js'
const secret=process.env.JWT_SECRET;if(!secret)throw new Error('JWT_SECRET is required. Copy .env.example to .env and set a strong secret.')
const db=openDb();await db.query('SELECT 1');await initializeDb(db)
// A dedicated admin account is created from environment variables; never expose admin registration.
if(process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){const email=process.env.ADMIN_EMAIL.toLowerCase();const exists=await db.query('SELECT id FROM users WHERE email=$1',[email]);if(!exists.rowCount){const hash=await bcrypt.hash(process.env.ADMIN_PASSWORD,12);await db.query('INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4)',[process.env.ADMIN_NAME||'HireHub Administrator',email,hash,'admin'])}}
const port=Number(process.env.PORT||4000);createApp({db,secret,uploadDir:process.env.UPLOAD_DIR||'server/uploads'}).listen(port,()=>console.log(`HireHub API listening on ${port}`))
