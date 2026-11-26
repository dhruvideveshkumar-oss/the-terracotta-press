const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'inquiries.json');

// Your private passcode for Owner Door (you can change this anytime)
const OWNER_PASSCODE = 'dhruvi2026';

app.use(express.json());
app.use(express.static(path.join(__dirname, '')));

function readInquiries() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeInquiries(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Visitor submits a story or brand inquiry
app.post('/api/inquiries', (req, res) => {
  const { name, email, company, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const inquiries = readInquiries();
  const newEntry = {
    id: Date.now().toString(),
    name,
    email,
    company: company || '',
    message,
    reply: '',
    createdAt: new Date().toISOString()
  };

  inquiries.unshift(newEntry);
  writeInquiries(inquiries);
  res.status(201).json(newEntry);
});

// Owner views saved inquiries
app.get('/api/inquiries', (req, res) => {
  if (req.header('x-owner-passcode') !== OWNER_PASSCODE) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  res.json(readInquiries());
});

// Owner saves a reply note
app.post('/api/inquiries/:id/reply', (req, res) => {
  if (req.header('x-owner-passcode') !== OWNER_PASSCODE) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const inquiries = readInquiries();
  const target = inquiries.find(item => item.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Not found' });

  target.reply = req.body.reply || '';
  writeInquiries(inquiries);
  res.json(inquiries);});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);});
