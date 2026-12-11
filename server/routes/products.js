const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/featured', async (req, res, next) => {
  try {
    const products = await Product.find({ featuredType: { $ne: null } })
      .sort({ order: 1 })
      .lean();

    return res.json({
      mobile: products.filter((product) => product.featuredType === 'mobile'),
      laptop: products.filter((product) => product.featuredType === 'laptop')
    });
  } catch (error) {
    return next(error);
  }
});

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res, next) => {
  try {
    const { category, q } = req.query;
    const filter = { inCategory: true };

    if (category) {
      if (!['iphone', 'mac', 'ipad', 'watch'].includes(category)) {
        return res.status(400).json({ message: 'Unknown product category.' });
      }
      filter.category = category;
    }

    if (typeof q === 'string' && q.trim()) {
      const pattern = new RegExp(escapeRegex(q.trim()), 'i');
      filter.$or = [{ name: pattern }, { sku: pattern }];
    }

    const products = await Product.find(filter).sort({ order: 1 }).lean();
    return res.json(products);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
