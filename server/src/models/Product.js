import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  detail: { type: String, default: '' },
  category: { type: String, required: true, enum: ['fashion', 'grocery', 'electronics', 'essentials'] },
  subcategory: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, min: 0 },
  image: { type: String, default: '' },
  stock: { type: Number, default: 0, min: 0 }
}, { timestamps: true })

export default mongoose.model('Product', productSchema)
