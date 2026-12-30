import { query } from '../db/pool.js';
import { sendEmail } from './smtp.js';
import { notificationFields } from './fields.js';

const enabled = () => process.env.EMAIL_NOTIFICATIONS_ENABLED === 'true';

export function enqueueEmail(client, type, id) {
  return client.query(
    "INSERT INTO notification_outbox(submission_id,channel,form_type,status) VALUES ($1,'email',$2,$3)",
    [id, type, enabled() ? 'pending' : 'disabled']);
}

async function drain() {
  while (enabled()) {
    const { rows: [job] } = await query(`
      UPDATE notification_outbox SET status='sending', updated_at=now()
      WHERE channel='email' AND submission_id=(
        SELECT submission_id FROM notification_outbox
        WHERE channel='email' AND status='pending'
        ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED
      ) RETURNING submission_id, form_type`);
    if (!job) return;
    let status = 'failed';
    try {
      const fields = await notificationFields(job.form_type, job.submission_id);
      await sendEmail(fields);
      status = 'sent';
    } catch {
      console.error('Admin notification failed', job.submission_id);
    }
    await query("UPDATE notification_outbox SET status=$2, updated_at=now() WHERE submission_id=$1 AND channel='email'",
      [job.submission_id, status]);
  }
}

let running = false;
let requested = false;
export function dispatchEmails() {
  if (!enabled()) return;
  requested = true;
  if (running) return;
  running = true;
  setImmediate(async () => {
    try {
      while (requested) {
        requested = false;
        await drain();
      }
    } catch {
      console.error('Notification outbox unavailable');
    } finally {
      running = false;
      if (requested) dispatchEmails();
    }
  });
}
