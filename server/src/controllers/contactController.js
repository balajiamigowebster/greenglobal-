const crypto = require('crypto');
const { readCollection, appendToCollection } = require('../data/store');

const INQUIRIES_FILE = 'inquiries.json';

exports.submitInquiry = (req, res) => {
  const { name, email, phone, service, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, phone number, and message.',
    });
  }

  const inquiry = {
    id: `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name: name.trim(),
    email: (email || '').trim(),
    phone: phone.trim(),
    service: (service || 'General Landscape Consultation').trim(),
    message: message.trim(),
  };

  appendToCollection(INQUIRIES_FILE, inquiry);

  res.status(201).json({
    success: true,
    message:
      'Thank you for reaching out to Green Global Landscape! Our landscape specialist will call you back soon.',
    data: inquiry,
  });
};

exports.getInquiries = (req, res) => {
  const inquiries = readCollection(INQUIRIES_FILE);
  res.json({ success: true, count: inquiries.length, data: inquiries });
};
