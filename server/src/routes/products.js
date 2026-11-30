import { Router } from 'express'
import Product from '../models/Product.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.category) filter.category = req.query.category
    if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' }
    const products = await Product.find(filter).sort({ createdAt: -1 })
    res.json(products)
  } catch {
    res.status(500).json({ message: 'Could not fetch products' })
  }
})

router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

export default router
