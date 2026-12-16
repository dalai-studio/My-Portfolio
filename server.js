require('dotenv').config();

const path = require('node:path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const {
  createConsultation,
  setConsultationEmailStatus,
  listConsultations,
} = require('./db');
const { sendConsultationEmail } = require('./mailer');

const app = express();
const PORT = Number(process.env.PORT || 3000);

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'portfolio-backend' });
});

app.post('/api/meeting-request', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const mobile = String(req.body?.mobile || '').trim();
    const role = String(req.body?.role || '').trim() || 'Not specified';
    const subject = String(req.body?.subject || '').trim();

    if (!name || !email || !mobile || !subject) {
      return res.status(400).json({ ok: false, error: 'Please fill in all required fields.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (!/^[0-9+\s\-()]{7,15}$/.test(mobile)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid mobile number.' });
    }

    const id = createConsultation({
      name,
      email,
      mobile,
      role,
      subject,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    let emailResult = { sent: false, skipped: true };
    try {
      emailResult = await sendConsultationEmail({ id, name, email, mobile, role, subject });
      if (emailResult.sent) {
        setConsultationEmailStatus(id, 'sent');
      } else {
        setConsultationEmailStatus(id, 'skipped', emailResult.reason || null);
        console.warn(`[consultation #${id}] Email skipped: ${emailResult.reason}`);
      }
    } catch (mailErr) {
      setConsultationEmailStatus(id, 'failed', mailErr.message);
      console.error(`[consultation #${id}] Email failed:`, mailErr);
    }

    return res.status(201).json({
      ok: true,
      id,
      emailSent: emailResult.sent,
    });
  } catch (err) {
    console.error('Error handling /api/meeting-request:', err);
    return res.status(500).json({ ok: false, error: 'Server error. Please try again shortly.' });
  }
});

app.get('/api/consultations', (req, res) => {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey || req.get('x-api-key') !== configuredKey) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 200);
  return res.json({ ok: true, items: listConsultations(limit) });
});

const distPath = path.resolve(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
