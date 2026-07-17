const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  variants: [
    {
      size: String,
      color: String,
      sku: { type: String, required: true },
      stock: { type: Number, default: 0, min: 0 }
    }
  ],
  images: [String],
  isFeaured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  isOnSale: { type: Boolean, default: false },
  discountPercentage: { type: Number, min: 0, max: 100, default: 0 },
  // 👇 this connects product to a specific user
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },


}, { timestamps: true });


module.exports = mongoose.model('Product', productSchema);