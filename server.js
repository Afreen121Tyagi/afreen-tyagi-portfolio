// Simple Express backend for contact form
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const timestamp = new Date().toISOString();
  const entry = `${timestamp} | ${name} <${email}>\n${message}\n---\n`;

  // Append to messages.log
  const logPath = path.join(__dirname, 'messages.log');
  fs.appendFile(logPath, entry, (err) => {
    if (err) console.error('Failed to write log:', err);
  });

  // If SMTP settings are provided, try to send an email
  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    try {
      let transporter = nodemailer.createTransport({
        host: smtpHost,
        port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: process.env.SMTP_USER ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        } : undefined
      });

      await transporter.sendMail({
        from: process.env.FROM_EMAIL || 'no-reply@example.com',
        to: process.env.TO_EMAIL || process.env.SMTP_USER || 'you@example.com',
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      });

      return res.json({ message: 'Message received and emailed. Thank you!' });
    } catch (err) {
      console.error('Email send error:', err);
      return res.status(500).json({ message: 'Message received but failed to send email.' });
    }
  }

  // No SMTP configured — respond OK
  res.json({ message: 'Message received. Thank you!' });
});

app.listen(PORT, () => console.log(`Contact backend running on port ${PORT}`));
