import express from 'express'
import mongoose from 'mongoose'
import { fields, validate, evaluate, InputError } from './risk.js'

const definition = {}
for (const [key, rule] of Object.entries(fields)) {
  definition[key] = { ...rule, required: true }
  if (rule.type === String) definition[key].trim = true
  if (rule.type === Number) {
    definition[key].min = 0
    if (!rule.max) definition[key].validate = Number.isSafeInteger
  }
}
const schema = new mongoose.Schema(definition, {
  timestamps: true, strict: 'throw', versionKey: false, bufferCommands: false,
})
export const Release = mongoose.model('Release', schema)
export const router = express.Router()

function present(doc) {
  const { _id, createdAt, updatedAt, ...input } = doc.toObject()
  return { id: String(_id), createdAt, updatedAt, input, ...evaluate(input) }
}

router.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) throw new InputError('Invalid release ID.')
  next()
})

router.post('/releases', async (req, res) => {
  const doc = await Release.create(validate(req.body))
  res.status(201).json(present(doc))
})

router.get('/releases', async (req, res) => {
  const docs = await Release.find().sort({ updatedAt: -1, _id: -1 })
  res.json(docs.map(present))
})

router.get('/summary', async (req, res) => {
  const docs = await Release.find()
  const counts = { GO: 0, CAUTION: 0, 'NO-GO': 0 }
  let sum = 0
  for (const doc of docs) {
    const { decision, score } = present(doc)
    counts[decision]++
    sum += score
  }
  res.json({ total: docs.length, average: docs.length ? Math.round(sum / docs.length) : null, counts })
})

function respond(res, doc) {
  if (!doc) return res.status(404).json({ error: 'Release not found' })
  res.json(present(doc))
}

router.get('/releases/:id', async (req, res) => {
  respond(res, await Release.findById(req.params.id))
})

router.put('/releases/:id', async (req, res) => {
  const doc = await Release.findByIdAndUpdate(req.params.id, validate(req.body),
    { returnDocument: 'after', runValidators: true })
  respond(res, doc)
})

router.delete('/releases/:id', async (req, res) => {
  const doc = await Release.findByIdAndDelete(req.params.id)
  if (!doc) return respond(res, null)
  res.sendStatus(204)
})
