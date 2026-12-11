const bcrypt = require('bcryptjs');
const User = require('./models/User');

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@gmail.com').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'aadi123';

async function seedAdmin() {
  await User.updateMany(
    { $or: [{ role: { $exists: false } }, { role: null }] },
    { $set: { role: 'user' } }
  );

  const existing = await User.findOne({ email: ADMIN_EMAIL }).select('+password');

  if (!existing) {
    await User.create({
      fullName: 'Store Administrator',
      email: ADMIN_EMAIL,
      mobileNumber: '0000000000',
      shippingAddress: 'Admin Office',
      gender: 'other',
      pincode: '000000',
      password: await bcrypt.hash(ADMIN_PASSWORD, 10),
      role: 'admin'
    });

    return { created: true, email: ADMIN_EMAIL };
  }

  if (existing.role !== 'admin') {
    existing.role = 'admin';
    existing.password = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await existing.save();
    return { created: false, promoted: true, email: ADMIN_EMAIL };
  }

  return { created: false, promoted: false, email: ADMIN_EMAIL };
}

module.exports = seedAdmin;
