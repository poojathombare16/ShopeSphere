import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import productRoutes from './src/routes/products.js'

dotenv.config()
const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'ShopSphere API is running' }))
app.use('/api/products', productRoutes)

const PORT = process.env.PORT || 5000
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection failed:', err.message))
}
app.listen(PORT, () => console.log(`ShopSphere API running on port ${PORT}`))
