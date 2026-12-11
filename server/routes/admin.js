const express = require('express');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const CATEGORIES = ['iphone', 'mac', 'ipad', 'watch'];
const FEATURED_TYPES = [null, 'mobile', 'laptop'];
const ROLES = ['user', 'admin'];
const GENDERS = ['male', 'female', 'other'];

const clean = (value) => (typeof value === 'string' ? value.trim() : value);

const serializeUser = (user) => ({
  _id: user._id,
  fullName: user.fullName,
  email: user.email,
  mobileNumber: user.mobileNumber,
  shippingAddress: user.shippingAddress,
  gender: user.gender,
  pincode: user.pincode,
  role: user.role || 'user',
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});

const normalizeSpecs = (input) => {
  if (Array.isArray(input)) {
    return input
      .map((item) => ({ label: clean(item?.label || ''), value: clean(item?.value || '') }))
      .filter((item) => item.label && item.value);
  }

  if (typeof input === 'string') {
    return input
      .split(/\r?\n/)
      .map((line) => {
        const separator = line.indexOf(':');
        if (separator === -1) return null;
        return {
          label: line.slice(0, separator).trim(),
          value: line.slice(separator + 1).trim()
        };
      })
      .filter((item) => item && item.label && item.value);
  }

  return [];
};

const normalizeFeaturedType = (value) => {
  if (value === undefined || value === null || value === '' || value === 'none') {
    return null;
  }
  return value;
};

const toBoolean = (value) => {
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return Boolean(value);
};

const handleWriteError = (error, res) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with that unique value already exists.' });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors)[0].message });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid identifier.' });
  }
  return null;
};

router.use(requireAdmin);

router.get('/users', async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json(users.map(serializeUser));
  } catch (error) {
    return next(error);
  }
});

router.post('/users', async (req, res, next) => {
  try {
    const fullName = clean(req.body.fullName || '');
    const email = clean(req.body.email || '').toLowerCase();
    const mobileNumber = clean(req.body.mobileNumber || '');
    const shippingAddress = clean(req.body.shippingAddress || '');
    const gender = clean(req.body.gender || '');
    const pincode = clean(req.body.pincode || '');
    const password = req.body.password || '';
    const role = clean(req.body.role || 'user');

    if (
      !fullName ||
      !email ||
      !mobileNumber ||
      !shippingAddress ||
      !gender ||
      !pincode ||
      !password
    ) {
      return res.status(400).json({ message: 'Please fill in all fields.' });
    }

    if (!GENDERS.includes(gender)) {
      return res.status(400).json({ message: 'Please choose a valid gender.' });
    }

    if (!ROLES.includes(role)) {
      return res.status(400).json({ message: 'Please choose a valid role.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists.' });
    }

    const user = await User.create({
      fullName,
      email,
      mobileNumber,
      shippingAddress,
      gender,
      pincode,
      password: await bcrypt.hash(password, 10),
      role
    });

    return res.status(201).json({ message: 'User created.', user: serializeUser(user) });
  } catch (error) {
    return handleWriteError(error, res) || next(error);
  }
});

router.put('/users/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user identifier.' });
    }

    const user = await User.findById(req.params.id).select('+password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const updates = {};

    if (req.body.fullName !== undefined) {
      const fullName = clean(req.body.fullName);
      if (!fullName) {
        return res.status(400).json({ message: 'Full name is required.' });
      }
      updates.fullName = fullName;
    }

    if (req.body.email !== undefined) {
      const email = clean(req.body.email).toLowerCase();
      if (!email) {
        return res.status(400).json({ message: 'Email is required.' });
      }
      updates.email = email;
    }

    if (req.body.mobileNumber !== undefined) {
      const mobileNumber = clean(req.body.mobileNumber);
      if (!mobileNumber) {
        return res.status(400).json({ message: 'Mobile number is required.' });
      }
      updates.mobileNumber = mobileNumber;
    }

    if (req.body.shippingAddress !== undefined) {
      const shippingAddress = clean(req.body.shippingAddress);
      if (!shippingAddress) {
        return res.status(400).json({ message: 'Shipping address is required.' });
      }
      updates.shippingAddress = shippingAddress;
    }

    if (req.body.gender !== undefined) {
      const gender = clean(req.body.gender);
      if (!GENDERS.includes(gender)) {
        return res.status(400).json({ message: 'Please choose a valid gender.' });
      }
      updates.gender = gender;
    }

    if (req.body.pincode !== undefined) {
      const pincode = clean(req.body.pincode);
      if (!pincode) {
        return res.status(400).json({ message: 'Pincode is required.' });
      }
      updates.pincode = pincode;
    }

    if (req.body.role !== undefined) {
      const role = clean(req.body.role);
      if (!ROLES.includes(role)) {
        return res.status(400).json({ message: 'Please choose a valid role.' });
      }

      if (req.userId === req.params.id && role !== 'admin') {
        return res.status(400).json({ message: 'You cannot change your own role.' });
      }

      if (user.role === 'admin' && role === 'user') {
        const otherAdmins = await User.countDocuments({
          role: 'admin',
          _id: { $ne: user._id }
        });
        if (otherAdmins === 0) {
          return res.status(400).json({ message: 'Cannot remove the last admin account.' });
        }
      }

      updates.role = role;
    }

    if (req.body.password !== undefined && req.body.password !== '') {
      if (String(req.body.password).length < 6) {
        return res
          .status(400)
          .json({ message: 'Password must be at least 6 characters long.' });
      }
      updates.password = await bcrypt.hash(String(req.body.password), 10);
    }

    Object.assign(user, updates);
    await user.save();

    return res.json({ message: 'User updated.', user: serializeUser(user) });
  } catch (error) {
    return handleWriteError(error, res) || next(error);
  }
});

router.delete('/users/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user identifier.' });
    }

    if (req.userId === req.params.id) {
      return res.status(400).json({ message: 'You cannot delete your own account.' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.role === 'admin') {
      const otherAdmins = await User.countDocuments({
        role: 'admin',
        _id: { $ne: user._id }
      });
      if (otherAdmins === 0) {
        return res.status(400).json({ message: 'Cannot delete the last admin account.' });
      }
    }

    await user.deleteOne();
    return res.json({ message: 'User deleted.' });
  } catch (error) {
    return next(error);
  }
});

router.get('/products', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.json(products);
  } catch (error) {
    return next(error);
  }
});

router.post('/products', async (req, res, next) => {
  try {
    const sku = clean(req.body.sku || '');
    const name = clean(req.body.name || '');
    const image = clean(req.body.image || '');
    const category = clean(req.body.category || '');
    const price = Number(req.body.price);
    const featuredType = normalizeFeaturedType(req.body.featuredType);
    const order = Number(req.body.order);

    if (!sku || !name || !image || !category) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({ message: 'Please choose a valid category.' });
    }

    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({ message: 'Please enter a valid price.' });
    }

    if (!FEATURED_TYPES.includes(featuredType)) {
      return res.status(400).json({ message: 'Please choose a valid featured type.' });
    }

    const product = await Product.create({
      sku,
      name,
      price,
      image,
      category,
      specs: normalizeSpecs(req.body.specs),
      inCategory: req.body.inCategory === undefined ? true : toBoolean(req.body.inCategory),
      inStock: req.body.inStock === undefined ? true : toBoolean(req.body.inStock),
      featuredType,
      order: Number.isFinite(order) ? order : 0
    });

    return res.status(201).json({ message: 'Product created.', product });
  } catch (error) {
    return handleWriteError(error, res) || next(error);
  }
});

router.put('/products/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product identifier.' });
    }

    const updates = {};

    if (req.body.sku !== undefined) {
      const sku = clean(req.body.sku);
      if (!sku) {
        return res.status(400).json({ message: 'SKU is required.' });
      }
      updates.sku = sku;
    }

    if (req.body.name !== undefined) {
      const name = clean(req.body.name);
      if (!name) {
        return res.status(400).json({ message: 'Product name is required.' });
      }
      updates.name = name;
    }

    if (req.body.image !== undefined) {
      const image = clean(req.body.image);
      if (!image) {
        return res.status(400).json({ message: 'Image path is required.' });
      }
      updates.image = image;
    }

    if (req.body.category !== undefined) {
      const category = clean(req.body.category);
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({ message: 'Please choose a valid category.' });
      }
      updates.category = category;
    }

    if (req.body.price !== undefined) {
      const price = Number(req.body.price);
      if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({ message: 'Please enter a valid price.' });
      }
      updates.price = price;
    }

    if (req.body.specs !== undefined) {
      updates.specs = normalizeSpecs(req.body.specs);
    }

    if (req.body.inCategory !== undefined) {
      updates.inCategory = toBoolean(req.body.inCategory);
    }

    if (req.body.inStock !== undefined) {
      updates.inStock = toBoolean(req.body.inStock);
    }

    if (req.body.featuredType !== undefined) {
      const featuredType = normalizeFeaturedType(req.body.featuredType);
      if (!FEATURED_TYPES.includes(featuredType)) {
        return res.status(400).json({ message: 'Please choose a valid featured type.' });
      }
      updates.featuredType = featuredType;
    }

    if (req.body.order !== undefined) {
      const order = Number(req.body.order);
      if (!Number.isFinite(order)) {
        return res.status(400).json({ message: 'Please enter a valid display order.' });
      }
      updates.order = order;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No changes were provided.' });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.json({ message: 'Product updated.', product });
  } catch (error) {
    return handleWriteError(error, res) || next(error);
  }
});

router.delete('/products/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product identifier.' });
    }

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.json({ message: 'Product deleted.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
