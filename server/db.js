const mongoose = require('mongoose')

let cached = global.__ledgerlyMongo
if (!cached) cached = global.__ledgerlyMongo = { connection: null, promise: null }

async function connectMongo() {
  if (cached.connection) return cached.connection
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured yet.')
  if (!cached.promise) cached.promise = mongoose.connect(process.env.MONGODB_URI, { dbName: 'ledgerly' })
  cached.connection = await cached.promise
  return cached.connection
}

module.exports = { connectMongo }
