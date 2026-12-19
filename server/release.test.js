import { test, expect, vi } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'
import app from './app.js'
import { Release } from './releases.js'
import { classify, evaluate, validate } from './risk.js'

const clean = {
  name: 'Checkout', version: '1.0', tests: 100, coverage: 80,
  criticalBugs: 0, highBugs: 0, criticalVulns: 0, highVulns: 0,
  mediumVulns: 0, lowVulns: 0, files: 25, migration: 'none', rollback: true, staging: true,
}

test('clean release is deterministic and unchanged', () => {
  const input = Object.freeze({ ...clean })
  const result = evaluate(input)
  expect(result).toMatchObject({ score: 0, level: 'Low', decision: 'GO' })
  expect(result).toEqual(evaluate(input))
  expect(result.factors).toHaveLength(8)
})

test('all factors cap at 100 in total', () => {
  const result = evaluate({ ...clean, tests: 0, coverage: 0, highBugs: 999,
    highVulns: 999, files: 101, migration: 'unverified', staging: false, rollback: false })
  expect(result).toMatchObject({ score: 100, level: 'Critical', decision: 'NO-GO' })
  expect(result.factors.every(f=>f.points === f.max && f.action && f.explanation)).toBe(true)
})

test.each([[24,'Low'],[25,'Medium'],[49,'Medium'],[50,'High'],[74,'High'],[75,'Critical']])(
  'classifies %i as %s', (score, level)=>expect(classify(score)).toBe(level))

test.each([[24,'GO'],[25,'CAUTION'],[49,'CAUTION'],[50,'NO-GO']])(
  'decision at %i points without blockers', (score,decision)=>{
    const result = evaluate({ ...clean, highBugs: 4, lowVulns: score < 40 ? score-20 : 20,
      tests: score < 40 ? 100 : 100-(score-40)*2 })
    expect(result).toMatchObject({ score, decision })
    expect(result.factors.some(f=>f.blocker)).toBe(false)
  })

test.each([{tests:79.99},{criticalBugs:1},{criticalVulns:1},{migration:'unverified'},{rollback:false},{staging:false}])(
  'hard blocker overrides low score %j', change=>{
    const result = evaluate({...clean,...change})
    expect(result).toMatchObject({ level:'Low', decision:'NO-GO' })
    expect(result.factors.filter(f=>f.blocker)).toHaveLength(1)
  })

test('rounds fractional penalties up and respects file boundaries', ()=>{
  expect(evaluate({...clean, coverage:79.99, tests:99.9, files:26}).score).toBe(4)
  expect(evaluate({...clean, files:100, migration:'verified'}).score).toBe(4)
  expect(evaluate({...clean, files:101}).score).toBe(5)
})

test.each([{name:' '},{version:'x'.repeat(41)},{files:1.1},{files:Number.MAX_SAFE_INTEGER+1},
  {coverage:101},{tests:-1},{tests:NaN},{tests:'100'},{criticalBugs:null},{rollback:1},
  {migration:'pending'},{score:0},{highVulns:-1},{name:{$ne:null}}])(
  'rejects invalid input %j', change=>expect(()=>validate({...clean,...change})).toThrow())

test('schema rejects invalid values independently', async ()=>{
  const doc = new Release({...clean, tests:101, files:1.5, name:' '})
  await expect(doc.validate()).rejects.toMatchObject({
    errors: { files: expect.any(Error), name: expect.any(Error), tests: expect.any(Error) },
  })
})

test('invalid requests fail before persistence', async ()=>{
  await request(app).post('/api/releases').send({}).expect(400)
  await request(app).post('/api/releases').send({...clean,decision:'GO'}).expect(400)
  await request(app).get('/api/releases/invalid').expect(400)
  await request(app).delete('/api/releases/invalid').expect(400)
})

test('internal errors never leak database details', async ()=>{
  const spy = vi.spyOn(Release,'create').mockRejectedValue(new Error('private details'))
  try {
    await request(app).post('/api/releases').send(clean).expect(500,{error:'Internal server error'})
  } finally { spy.mockRestore() }
})

test.skipIf(!process.env.TEST_MONGODB_URI)('real MongoDB lifecycle and summary', async ()=>{
  const dbName = 'releaseguard_test_'+new mongoose.Types.ObjectId()
  await mongoose.connect(process.env.TEST_MONGODB_URI, { dbName, serverSelectionTimeoutMS:5000 })
  try {
    const base = '/api/releases'
    const {body} = await request(app).post(base).send(clean).expect(201)
    expect(body.decision).toBe('GO')
    const path = base+'/'+body.id
    expect((await Release.findById(body.id)).name).toBe(clean.name)
    expect((await request(app).get(base).expect(200)).body).toEqual([body])
    await request(app).get(path).expect(200,body)
    await request(app).put(path).send({...clean,files:-1}).expect(400)
    const updated = await request(app).put(path).send({...clean,criticalBugs:1}).expect(200)
    expect(updated.body).toMatchObject({id:body.id,score:20,decision:'NO-GO'})
    await request(app).get(path).expect(200,updated.body)
    await request(app).get('/api/summary').expect(200,{total:1,average:20,counts:{GO:0,CAUTION:0,'NO-GO':1}})
    await request(app).delete(path).expect(204)
    await request(app).get(path).expect(404)
    await request(app).put(path).send(clean).expect(404)
    await request(app).delete(path).expect(404)
    await request(app).get(base).expect(200,[])
    expect((await request(app).get('/api/summary')).body.average).toBeNull()
  } finally {
    try { await mongoose.connection.dropDatabase() }
    finally { await mongoose.disconnect() }
  }
}, 20000)
