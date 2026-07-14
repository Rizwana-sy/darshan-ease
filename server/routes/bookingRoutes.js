const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const admin = require('../middleware/admin')
const { createBooking, getUserBookings, getAllBookings, getBookingById, deleteBooking } = require('../controllers/bookingController')

router.post('/', auth, createBooking)
router.get('/', auth, getUserBookings)
router.get('/all', auth, admin, getAllBookings)
router.get('/:id', auth, getBookingById)
router.delete('/:id', auth, admin, deleteBooking)

module.exports = router
