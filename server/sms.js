const express = require('express')
const { connectMongo } = require('./db')
const { Customer, SmsLog } = require('./models')

const router = express.Router()
router.post('/send', async (req, res) => {
  try {
    await connectMongo()
    const { customerId, phone, amount, type } = req.body
    if (!/^8801\d{9}$/.test(phone)) return res.status(400).json({ error: 'Phone must use 8801XXXXXXXXX format.' })
    const message = type === 'Paid' ? `${process.env.COMPANY_NAME || 'Your Company'}: Payment of BDT ${amount} received. Thank you.` : `${process.env.COMPANY_NAME || 'Your Company'}: Your outstanding balance is BDT ${amount}. Please arrange payment. Thank you.`
    if (!process.env.BULKSMSBD_API_KEY || !process.env.BULKSMSBD_MASKING_SENDER_ID) return res.status(503).json({ error: 'BulkSMSBD credentials are not configured yet.', message })
    const providerResponse = await fetch('https://bulksmsbd.net/api/smsapi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ api_key: process.env.BULKSMSBD_API_KEY, senderid: process.env.BULKSMSBD_MASKING_SENDER_ID, number: phone, message }) }).then((response) => response.json())
    const success = providerResponse.response_code === 202
    await SmsLog.create({ customer: customerId || (await Customer.findOne({ phone }))?._id, phone, message, status: success ? 'sent' : 'failed', providerResponse })
    res.status(success ? 200 : 502).json({ success, message, providerResponse })
  } catch (error) { res.status(500).json({ error: error.message }) }
})
module.exports = router
