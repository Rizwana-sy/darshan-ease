const Temple = require('../models/Temple')

exports.getTemples = async (req, res) => {
  try {
    const temples = await Temple.find().sort({ createdAt: -1 })
    res.json(temples)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id)
    if (!temple) return res.status(404).json({ message: 'Temple not found' })
    res.json(temple)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.createTemple = async (req, res) => {
  try {
    const temple = await Temple.create(req.body)
    res.status(201).json(temple)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(temple)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.deleteTemple = async (req, res) => {
  try {
    await Temple.findByIdAndDelete(req.params.id)
    res.json({ message: 'Temple deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
