const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const { getTemples, getTempleById, createTemple, updateTemple, deleteTemple } = require('../controllers/templeController')

router.get('/', getTemples)
router.get('/:id', getTempleById)
router.post('/', auth, createTemple)
router.put('/:id', auth, updateTemple)
router.delete('/:id', auth, deleteTemple)

module.exports = router
