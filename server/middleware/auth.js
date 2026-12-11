const jwt = require('jsonwebtoken');
const User = require('../models/User');

function getToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7);
  }
  return null;
}

function getPayload(token) {
  return jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
}

function requireAuth(req, res, next) {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    const payload = getPayload(token);
    req.userId = payload.id;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

async function requireAdmin(req, res, next) {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    const payload = getPayload(token);
    const user = await User.findById(payload.id).select('role');

    if (!user) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    req.userId = payload.id;
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    return next(error);
  }
}

function optionalAuth(req, res, next) {
  const token = getToken(req);

  if (!token) {
    return next();
  }

  try {
    const payload = getPayload(token);
    req.userId = payload.id;
  } catch (error) {
    req.userId = null;
  }

  return next();
}

module.exports = { requireAuth, requireAdmin, optionalAuth };
