const nodemailer = require('nodemailer');

/**
 * Escapes HTML special characters to prevent injection in email bodies.
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSmtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Sends a notification email with the submitted consulting/meeting details.
 */
async function sendConsultationEmail({ id, name, email, mobile, role, subject }) {
  if (!isSmtpConfigured()) {
    return { sent: false, skipped: true, reason: 'SMTP credentials not configured in .env' };
  }

  const transporter = createTransporter();
  const to = process.env.MAIL_TO || 'biswa@4thorbit.in';
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;

  const textBody = [
    `New Consulting / 1:1 Meeting Request (#${id})`,
    '----------------------------------------',
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Mobile:  ${mobile}`,
    `Role:    ${role || 'Not specified'}`,
    '',
    'Subject / Message:',
    subject,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e2ea;border-radius:10px;overflow:hidden;">
      <div style="background:#0d1b3e;color:#fff;padding:18px 24px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#22d3ee;margin-bottom:4px;">New Inquiry #${id}</div>
        <h2 style="margin:0;font-size:20px;font-weight:600;">Consulting / 1:1 Meeting Request</h2>
      </div>
      <div style="padding:20px 24px;background:#fff;color:#1c1c2a;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <tr><td style="padding:6px 0;color:#6b6b7e;width:110px;"><strong>Name</strong></td><td style="padding:6px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b6b7e;"><strong>Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#6b6b7e;"><strong>Mobile</strong></td><td style="padding:6px 0;"><a href="tel:${escapeHtml(mobile)}">${escapeHtml(mobile)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#6b6b7e;"><strong>Category</strong></td><td style="padding:6px 0;">${escapeHtml(role || 'Not specified')}</td></tr>
        </table>
        <div style="background:#f7f7f9;border-left:3px solid #2250f4;padding:12px 16px;border-radius:0 6px 6px 0;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6b6b7e;margin-bottom:6px;">Message</div>
          <div style="white-space:pre-wrap;">${escapeHtml(subject)}</div>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject: `[Consulting Request] ${name} — ${role || '1:1 Meeting'}`,
    text: textBody,
    html: htmlBody,
  });

  return { sent: true, skipped: false };
}

module.exports = {
  sendConsultationEmail,
};
