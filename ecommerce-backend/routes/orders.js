const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

router.post('/checkout', protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    console.log('✅ Cart items:', cart.items.map(i => ({
      title: i.product?.title,
      price: i.product?.price,
      qty: i.quantity
    })));

    const line_items = cart.items.map(item => ({
      price_data: {
        currency: 'inr',
        product_data: { name: item.product?.title || 'Unnamed' },
        unit_amount: Math.round((item.product?.price || 0) * 100)
      },
      quantity: item.quantity
    }));

    console.log('✅ Stripe line_items:', line_items);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`
    });

    console.log('✅ Session created:', session.id);

    const total = cart.items.reduce(
      (sum, i) => sum + i.quantity * (i.product?.price || 0),
      0
    );

    await Order.create({
      user: req.user._id,
      items: cart.items.map(i => ({
        product: i.product?._id,
        title: i.product?.title,
        price: i.product?.price,
        quantity: i.quantity
      })),
      totalPrice: total
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('❌ Checkout Error:', err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
