const Booking = require('../models/Booking')

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      user: req.user._id,
      bookingID: `DRS-${Math.floor(100000 + Math.random() * 900000)}`
    })
    const populated = await Booking.findById(booking._id).populate('temple').populate('user')
    res.status(201).json({ booking: populated })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('temple').sort({ createdAt: -1 })
    res.json(bookings)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('temple').populate('user').sort({ createdAt: -1 })
    res.json(bookings)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('temple').populate('user')
    res.json({ booking })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id)
    res.json({ message: 'Booking deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
