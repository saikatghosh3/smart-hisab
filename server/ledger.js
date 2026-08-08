const express = require('express')
const { connectMongo } = require('./db')
const { Customer, LedgerEntry } = require('./models')

const router = express.Router()
router.get('/', async (req, res) => {
  try {
    await connectMongo()
    const page = Math.max(Number(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100)
    const type = ['Due', 'Paid'].includes(req.query.type) ? req.query.type : undefined
    const query = type ? { type } : {}
    const [items, total] = await Promise.all([LedgerEntry.find(query).populate('customer').sort({ date: -1 }).skip((page - 1) * limit).limit(limit).lean(), LedgerEntry.countDocuments(query)])
    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) })
  } catch (error) { res.status(503).json({ error: error.message }) }
})
router.post('/', async (req, res) => {
  try {
    await connectMongo()
    const { customer: name, phone, amount, type, date, note } = req.body
    if (!name || !/^8801\d{9}$/.test(phone) || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !['Due', 'Paid'].includes(type)) return res.status(400).json({ error: 'Invalid ledger entry.' })
    const customer = await Customer.findOneAndUpdate({ phone }, { name, phone }, { new: true, upsert: true, setDefaultsOnInsert: true })
    const reference = `DL-${Date.now().toString().slice(-7)}`
    const entry = await LedgerEntry.create({ reference, customer: customer._id, amount: Number(amount), type, date, note })
    res.status(201).json(await entry.populate('customer'))
  } catch (error) { res.status(500).json({ error: error.message }) }
})
module.exports = router
