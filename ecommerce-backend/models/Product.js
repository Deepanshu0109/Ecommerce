const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    brand: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 }, // matches your seeder's `stock`
    image: { type: String, required: true } // 👈 single image path like "/assets/products/xyz.jpg"
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
