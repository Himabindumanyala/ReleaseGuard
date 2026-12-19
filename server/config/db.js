import mongoose from 'mongoose'

export function connectDB(uri) {
  if (!uri) throw new Error('MONGODB_URI is required')
  return mongoose.connect(uri)
}
