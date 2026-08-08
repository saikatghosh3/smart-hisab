require('dotenv').config()
const express = require('express')
const cors = require('cors')
const ledgerRoutes = require('./ledger')
const smsRoutes = require('./sms')

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'ledgerly-api', mongoConfigured: Boolean(process.env.MONGODB_URI) }))
app.use('/api/ledger', ledgerRoutes)
app.use('/api/sms', smsRoutes)

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`[ledgerly] API listening on ${port}`))
