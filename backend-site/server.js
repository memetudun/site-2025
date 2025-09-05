require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// POST endpoint for contact form
app.post('/send', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).send('Eksik bilgi');
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    await transporter.sendMail({
      from: `"Mehmet Udun Site" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      subject: `Yeni İletişim: ${name}`,
      text: `Gönderen: ${name} <${email}>
Mesaj: ${message}`
    });
    res.send('Mesaj başarıyla gönderildi!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Hata oluştu');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
