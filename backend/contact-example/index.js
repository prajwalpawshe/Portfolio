// Simple Express contact endpoint example
const express = require('express');
const multer = require('multer');
const upload = multer();  
const app = express();
const port = process.env.PORT || 3000;

app.post('/api/contact', upload.none(), (req, res) => {
  const { fullName, email, phone, subject, message } = req.body;
  if(!fullName || !email || !message) return res.status(400).json({ error: 'Missing required fields' });

  // TODO: integrate email sending (SendGrid, SES) or persist to DB
  console.log('Contact submission', { fullName, email, phone, subject, message });

  res.json({ ok: true, message: 'Received' });
});

app.get('/', (req,res)=>res.send('Contact example running'));

app.listen(port, ()=> console.log('Contact example listening on', port));
