const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
  date: { type: String, required: true },
  slot: { type: String, required: true },
  persons: { type: Number, required: true },
  bookingID: { type: String, required: true, unique: true },
  status: { type: String, default: 'Confirmed' }
}, { timestamps: true })

module.exports = mongoose.model('Booking', bookingSchema)
