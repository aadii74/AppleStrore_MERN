const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const phone = (req.body.phone || '').trim();
    const subject = (req.body.subject || '').trim();
    const message = (req.body.message || '').trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const contact = await Contact.create({ name, email, phone, subject, message });

    return res.status(201).json({
      message: "Thank you! Your message has been sent successfully. We'll get back to you soon.",
      contactId: contact._id
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
