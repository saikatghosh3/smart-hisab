const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, phone: { type: String, required: true, match: /^8801\d{9}$/ }, active: { type: Boolean, default: true } }, { timestamps: true })
const ledgerSchema = new mongoose.Schema({ reference: { type: String, unique: true, required: true }, customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, amount: { type: Number, required: true, min: 1 }, type: { type: String, enum: ['Due', 'Paid'], required: true }, date: { type: Date, required: true }, note: { type: String, trim: true, maxlength: 240 } }, { timestamps: true })
const smsLogSchema = new mongoose.Schema({ customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, phone: { type: String, required: true }, message: { type: String, required: true }, status: { type: String, enum: ['sent', 'failed'], required: true }, providerResponse: mongoose.Schema.Types.Mixed }, { timestamps: true })

module.exports = { Customer: mongoose.models.Customer || mongoose.model('Customer', customerSchema), LedgerEntry: mongoose.models.LedgerEntry || mongoose.model('LedgerEntry', ledgerSchema), SmsLog: mongoose.models.SmsLog || mongoose.model('SmsLog', smsLogSchema) }
