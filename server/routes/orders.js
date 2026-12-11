const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { requireAuth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

const TAX_RATE = 0.18;

const round2 = (value) => Math.round(value * 100) / 100;

router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const rawItems = Array.isArray(req.body.items) ? req.body.items : [];
    const shipping = req.body.shipping || {};

    if (rawItems.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    const requiredShipping = ['fullName', 'email', 'phone', 'address', 'pincode'];
    for (const field of requiredShipping) {
      if (!String(shipping[field] || '').trim()) {
        return res.status(400).json({ message: 'Please complete the shipping information.' });
      }
    }

    const quantities = new Map();
    for (const item of rawItems) {
      const productId = String(item.productId || '');
      const quantity = Number(item.quantity);

      if (!mongoose.Types.ObjectId.isValid(productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        return res.status(400).json({ message: 'One or more cart items are invalid.' });
      }

      quantities.set(productId, (quantities.get(productId) || 0) + quantity);
    }

    const products = await Product.find({ _id: { $in: [...quantities.keys()] } }).lean();
    const productMap = new Map(products.map((product) => [product._id.toString(), product]));

    if (productMap.size !== quantities.size) {
      return res.status(400).json({ message: 'One or more products are no longer available.' });
    }

    const outOfStock = products.filter((product) => product.inStock === false);
    if (outOfStock.length > 0) {
      return res.status(400).json({
        message: `Out of stock: ${outOfStock
          .map((product) => product.name)
          .join(', ')}. Remove these items from your cart to continue.`
      });
    }

    const items = [];
    let subtotal = 0;

    for (const [productId, quantity] of quantities) {
      const product = productMap.get(productId);
      subtotal += product.price * quantity;
      items.push({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity
      });
    }

    subtotal = round2(subtotal);
    const tax = round2(subtotal * TAX_RATE);
    const total = round2(subtotal + tax);

    const order = await Order.create({
      orderNumber: `AS-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      user: req.userId || null,
      items,
      shipping: {
        fullName: String(shipping.fullName).trim(),
        email: String(shipping.email).trim().toLowerCase(),
        phone: String(shipping.phone).trim(),
        address: String(shipping.address).trim(),
        pincode: String(shipping.pincode).trim(),
        paymentMethod: shipping.paymentMethod === 'ONLINE' ? 'ONLINE' : 'COD'
      },
      subtotal,
      tax,
      total
    });

    return res.status(201).json({ message: 'Order placed successfully.', order });
  } catch (error) {
    return next(error);
  }
});

router.get('/mine', requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 }).lean();
    return res.json(orders);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
