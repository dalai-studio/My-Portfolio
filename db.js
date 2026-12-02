const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.resolve(process.env.DB_PATH || './data/consultations.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    mobile TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Not specified',
    subject TEXT NOT NULL,
    email_status TEXT NOT NULL DEFAULT 'pending',
    email_error TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO consultations (name, email, mobile, role, subject, ip_address, user_agent)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const updateEmailStatusStmt = db.prepare(`
  UPDATE consultations
  SET email_status = ?, email_error = ?
  WHERE id = ?
`);

const listStmt = db.prepare(`
  SELECT id, name, email, mobile, role, subject, email_status, email_error, created_at
  FROM consultations
  ORDER BY id DESC
  LIMIT ?
`);

/**
 * Inserts a new consulting/meeting request and returns its row ID.
 */
function createConsultation({ name, email, mobile, role, subject, ipAddress, userAgent }) {
  const result = insertStmt.run(
    name,
    email,
    mobile,
    role || 'Not specified',
    subject,
    ipAddress || null,
    userAgent || null
  );
  return Number(result.lastInsertRowid);
}

/**
 * Updates the email delivery status for a stored consultation record.
 */
function setConsultationEmailStatus(id, status, errorMessage = null) {
  updateEmailStatusStmt.run(status, errorMessage, id);
}

/**
 * Lists recent consultation requests.
 */
function listConsultations(limit = 50) {
  return listStmt.all(limit);
}

module.exports = {
  createConsultation,
  setConsultationEmailStatus,
  listConsultations,
};
