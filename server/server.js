const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Temple = require('./models/Temple')

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const seedData = async () => {
  const adminExists = await User.findOne({ email: 'admin@darshanease.com' })
  if (!adminExists) {
    const hashed = await bcrypt.hash('admin123', 10)
    await User.create({ name: 'Admin User', email: 'admin@darshanease.com', password: hashed, role: 'admin' })
  }

  const templeCount = await Temple.countDocuments()
  if (templeCount === 0) {
    const temples = [
      {
        name: 'Tirumala Temple',
        description: 'A sacred pilgrimage destination known for Lord Venkateswara.',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
        location: 'Tirupati',
        timing: '05:00 AM - 09:00 PM',
        price: 250,
        slots: 120,
        category: 'Vaishnavite'
      },
      {
        name: 'Kashi Vishwanath',
        description: 'One of the holiest Shiva temples in the world.',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
        location: 'Varanasi',
        timing: '02:00 AM - 11:00 PM',
        price: 200,
        slots: 90,
        category: 'Shaivite'
      },
      {
        name: 'Ramanathaswamy Temple',
        description: 'A majestic temple at the southern tip of India.',
        image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
        location: 'Rameswaram',
        timing: '05:00 AM - 01:00 PM',
        price: 180,
        slots: 80,
        category: 'Shaivite'
      },
      {
        name: 'Meenakshi Amman Temple',
        description: 'A vibrant Dravidian temple famous for its architecture.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
        location: 'Madurai',
        timing: '05:00 AM - 09:00 PM',
        price: 220,
        slots: 100,
        category: 'Shakti'
      },
      {
        name: 'Kedarnath Temple',
        description: 'A revered Himalayan shrine dedicated to Lord Shiva.',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
        location: 'Kedarnath',
        timing: '04:00 AM - 08:00 PM',
        price: 300,
        slots: 70,
        category: 'Shaivite'
      },
      {
        name: 'Kanyakumari Temple',
        description: 'A beautiful coastal shrine with spiritual significance.',
        image: 'https://images.unsplash.com/photo-1605649487212-47bdab3b4b39?auto=format&fit=crop&w=800&q=80',
        location: 'Kanyakumari',
        timing: '06:00 AM - 10:00 PM',
        price: 160,
        slots: 60,
        category: 'Shakti'
      }
    ]
    await Temple.insertMany(temples)
  }
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected')
    await seedData()
    console.log('Demo data ready')
  })
  .catch((err) => console.error(err))

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/temples', require('./routes/templeRoutes'))
app.use('/api/bookings', require('./routes/bookingRoutes'))
app.use('/api/users', require('./routes/userRoutes'))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
