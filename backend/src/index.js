require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs/promises');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const { detectAIContent } = require('./aiDetector');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

const upload = multer({
  dest: path.join(__dirname, '..', 'uploads'),
  limits: { fileSize: 15 * 1024 * 1024 },
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });
  res.json({ token: 'mock-token', user: { email, name: 'Mock User' } });
});

app.post('/api/auth/signup', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });
  res.json({ token: 'mock-token', user: { email, name: 'Mock User' } });
});

const readFileText = async (filepath) => {
  const ext = path.extname(filepath).toLowerCase();
  const data = await fs.readFile(filepath);

  if (ext === '.txt') return data.toString('utf-8');
  if (ext === '.pdf') {
    const parsed = await pdfParse(data);
    return parsed.text;
  }
  if (ext === '.docx') {
    const parsed = await mammoth.extractRawText({ buffer: data });
    return parsed.value;
  }
  return '';
};

app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  try {
    const text = await readFileText(req.file.path);
    const report = detectAIContent(text);
    res.json({ filename: req.file.originalname, text, report });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error processing file' });
  }
});

app.post('/api/analyze-text', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });
  const report = detectAIContent(text);
  res.json({ report });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));