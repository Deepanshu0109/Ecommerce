const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const products = [
  {
    title: 'Wireless Headphones',
    description: 'Noise-cancelling Bluetooth headphones with 20h battery life.',
    category: 'Electronics',
    price: 1999,
    stock: 50,
    image: '/assets/products/headphones.jpeg'
  },
  {
    title: 'Classic Hoodie',
    description: 'Soft cotton hoodie with front pocket and drawstring hood.',
    category: 'Clothing',
    price: 899,
    stock: 100,
    image: '/assets/products/hoodie.jpeg'
  },
  {
    title: 'Stainless Steel Bottle',
    description: 'Leak-proof reusable bottle, keeps drinks hot or cold for 12h.',
    category: 'Home & Kitchen',
    price: 499,
    stock: 200,
    image: '/assets/products/bootle.jpg'
  },
  {
    title: '4K Action Camera',
    description: 'Waterproof action camera with 4K resolution and wide-angle lens.',
    category: 'Electronics',
    price: 2999,
    stock: 30,
    image: '/assets/products/camera.webp'
  },
  {
    title: 'Running Shoes',
    description: 'Lightweight running shoes with breathable mesh and gel cushion.',
    category: 'Footwear',
    price: 1499,
    stock: 120,
    image: '/assets/products/sneakers.avif'
  },
  {
    title: 'Smart Watch',
    description: 'Smart watch with heart-rate monitor, GPS, and interchangeable straps.',
    category: 'Gadgets',
    price: 2499,
    stock: 45,
    image: '/assets/products/watch.jpg'
  },
  {
    title: 'Minimalist Table Lamp',
    description: 'LED table lamp with adjustable brightness and color temperature.',
    category: 'Home Decor',
    price: 799,
    stock: 80,
    image: '/assets/products/lamp.avif'
  },
  {
    title: 'Wireless Charger Pad',
    description: 'Fast wireless charger pad compatible with all Qi-enabled devices.',
    category: 'Accessories',
    price: 699,
    stock: 150,
    image: '/assets/products/charger.webp'
  },
  {
    title: 'Leather Wallet',
    description: 'Genuine leather wallet with multiple card slots and coin pocket.',
    category: 'Accessories',
    price: 1199,
    stock: 60,
    image: '/assets/products/wallet.jpg'
  },
  {
    title: 'Yoga Mat',
    description: 'Eco-friendly yoga mat with non-slip surface and carry strap.',
    category: 'Sports',
    price: 1299,
    stock: 100,
    image: '/assets/products/yogamat.jpeg'
  }
];

const seedData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Products seeded successfully');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seedData();
