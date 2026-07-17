const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()
const cors = require('cors');

const app = express()
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'], 
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json())

// Serve static files from images directory
app.use('/images', express.static('images'))

// routers
const userRouter = require('./routes/user.route')
app.use('/api/users', userRouter) 

const productRouter = require('./routes/products.route')
app.use('/api/products', productRouter)


const categoryRouter = require('./routes/category.route')
app.use('/api/categories', categoryRouter)







const start = async () => {
  const MONGO_URL = process.env.MONGO_URL
  if (!MONGO_URL) {
    process.exit(1)
  }

  try {
    await mongoose.connect(MONGO_URL)
    console.log('Database connected successfully')

    const PORT = process.env.PORT || 5000
    app.listen(PORT, 'localhost', () => {
      console.log(`Server running at http://localhost:${PORT}/`)
    })
  } catch (err) {
    console.error('Database connection error:', err.message || err)
    process.exit(1)
  }
}

start()