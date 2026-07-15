const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const Subscribe = require('../models/Subscribe');
const ScheduleRequest = require('../models/ScheduleRequest');
const { sendEmail } = require('../utils/mailer');

// POST /api/contact
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }
    const contact = new Contact({ name, email, phone, company, message });
    await contact.save();
    
    /*
    // Send notification email
    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'affiguru@gmail.com', // fallback to user's email from file if not in env
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Company:</strong> ${company || 'N/A'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });
    */

    console.log(`📬 Contact form: ${name} <${email}>`);
    return res.status(200).json({ message: 'Thank you! We will reach out shortly.' });
  } catch (err) {
    console.error('Contact error:', err.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});

// POST /api/subscribe
router.post('/subscribe', async (req, res) => {
  try {
    const { email, subscribeFlag, unsubscribeFlag } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required.' });
    }
    await Subscribe.findOneAndUpdate(
      { email },
      { email, subscribeFlag: !!subscribeFlag, unsubscribeFlag: !!unsubscribeFlag, updatedAt: Date.now() },
      { upsert: true, new: true }
    );
    return res.status(200).json({ message: subscribeFlag ? "You're signed up!" : 'Preferences updated.' });
  } catch (err) {
    console.error('Subscribe error:', err.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});

// POST /api/schedulerequest
router.post('/schedulerequest', async (req, res) => {
  try {
    const { name, email, phone, prospectId, notes } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required.' });
    }
    const request = new ScheduleRequest({ name, email, phone, prospectId, notes });
    await request.save();

    // Send notification email
    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'affiguru@gmail.com',
      subject: `New Discovery Call Request from ${name}`,
      html: `
        <h3>Discovery Call Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Prospect ID:</strong> ${prospectId || 'N/A'}</p>
        <p><strong>Notes:</strong></p>
        <p>${notes || 'No additional notes'}</p>
      `
    });

    console.log(`📅 Schedule request: ${name} <${email}>`);
    return res.status(200).json({ message: 'Thank you! Your request has been submitted.' });
  } catch (err) {
    console.error('Schedule request error:', err.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
