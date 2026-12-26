import {test} from 'node:test'
import assert from 'node:assert/strict'
test('Week 3 configuration includes PostgreSQL, admin filters and pagination',async()=>{const pkg=await import('../../package.json',{with:{type:'json'}});assert.ok(pkg.default.dependencies.pg);const fs=await import('node:fs');const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');assert.match(app,/api\/admin\/applications/);assert.match(app,/totalPages/);assert.match(app,/LIMIT/);})
