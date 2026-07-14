const mongoose = require('mongoose')

const templeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  location: { type: String, required: true },
  timing: { type: String, required: true },
  price: { type: Number, required: true },
  slots: { type: Number, required: true },
  category: { type: String, required: true }
}, { timestamps: true })

module.exports = mongoose.model('Temple', templeSchema)
