import nodemailer from 'nodemailer';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

export async function sendEmail(fields) {
  const { SMTP_HOST: host, SMTP_PORT, SMTP_SECURE, SMTP_USER: user, SMTP_PASS: pass,
    MAIL_FROM: from, ADMIN_NOTIFICATION_EMAIL: recipient } = process.env;
  const port = Number(SMTP_PORT);
  const to = recipient?.split(',').map(address => address.trim());
  const mailbox = /^[a-z0-9._%+-]+@[a-z0-9.-]+$/i;
  if (!host || !user || !pass || !Number.isInteger(port) || port < 1 || port > 65535 ||
      !['true','false'].includes(SMTP_SECURE) || !to || ![from, ...to].every(a => a && mailbox.test(a))) {
    throw new Error('Invalid SMTP configuration');
  }
  const transport = nodemailer.createTransport({
    host, port, secure: SMTP_SECURE === 'true', requireTLS: true, auth: { user, pass },
    disableFileAccess: true, disableUrlAccess: true,
  });
  const entries = Object.entries(fields).filter(([, value]) => value);
  const rows = entries.map(([label, value]) => {
    const digits = value.replace(/[^+0-9]/g, '');
    const display = label === 'Phone' && /^\+?\d{7,15}$/.test(digits)
      ? `<a href="tel:${digits}">${escape(value)}</a>` : escape(value);
    return `<tr><th align="left" style="padding:8px;color:#16645c">${label}</th><td style="padding:8px">${display}</td></tr>`;
  }).join('');
  const brand = 'LIVE IN PEACE GLOBAL';
  const title = `New ${fields.Form} submission`;
  const result = await transport.sendMail({
    from, to, subject: `${brand} | ${title} | ${fields.Reference}`,
    text: [brand, title, '', ...entries.map(([k,v]) => k + ': ' + v)].join('\n'),
    html: `<div style="font:15px Arial;color:#173447;max-width:640px;margin:auto">
      <div style="background:#123749;color:#ffda89;padding:20px;font-weight:bold">${brand}</div>
      <h2>${title}</h2><table style="width:100%;background:#f4f8f7">${rows}</table></div>`,
  });
  if (result.rejected?.length || !result.accepted?.length) throw new Error('SMTP rejection');
}
