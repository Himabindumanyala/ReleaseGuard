import { expect, test, vi } from 'vitest'
import request from 'supertest'
import app from './app.js'

test('health reports process uptime and an ISO timestamp without MongoDB', async () => {
  const { body } = await request(app)
    .get('/api/health')
    .set('Origin', 'http://localhost:5173')
    .expect('Access-Control-Allow-Origin', 'http://localhost:5173')
    .expect('Content-Type', /json/)
    .expect(200)

  expect(body.status).toBe('ok')
  expect(body.uptime).toBeGreaterThanOrEqual(0)
  expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp)
})

test('unknown API routes return JSON', async () => {
  await request(app).get('/api/missing')
    .expect('Content-Type', /json/)
    .expect(404, { error: 'Route not found' })
})

test('production hides parser details for invalid JSON', async () => {
  vi.stubEnv('NODE_ENV', 'production')
  try {
    await request(app).post('/api/missing').type('json').send('{')
      .expect(400, { error: 'Invalid request' })
  } finally {
    vi.unstubAllEnvs()
  }
})
