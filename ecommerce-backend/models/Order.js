const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      title: String,
      price: Number,
      quantity: Number
    }
  ],
  totalPrice: Number,
  isPaid: { type: Boolean, default: false },
  paidAt: Date
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
