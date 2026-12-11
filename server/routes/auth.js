const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });

const publicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  mobileNumber: user.mobileNumber,
  shippingAddress: user.shippingAddress,
  gender: user.gender,
  pincode: user.pincode,
  role: user.role || 'user'
});

router.post('/register', async (req, res, next) => {
  try {
    const fullName = (req.body.full_name || req.body.fullName || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const mobileNumber = (req.body.mobile_number || req.body.mobileNumber || '').trim();
    const shippingAddress = (req.body.shipping_address || req.body.shippingAddress || '').trim();
    const gender = (req.body.gender || '').trim();
    const pincode = (req.body.pincode || '').trim();
    const password = req.body.password || '';
    const confirmPassword = req.body.confirm_password || req.body.confirmPassword || '';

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

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      mobileNumber,
      shippingAddress,
      gender,
      pincode,
      password: hashedPassword
    });

    return res.status(201).json({
      message: 'Registration successful.',
      user: publicUser(user)
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
    return next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!email || !password) {
      return res.status(400).json({ message: 'Please fill in all fields.' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.json({
      token: signToken(user._id.toString()),
      user: publicUser(user)
    });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
