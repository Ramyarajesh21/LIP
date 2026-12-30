import { query } from '../db/pool.js';

const forms = {
  contact: ['Contact', 'contact_enquiries', 'name', 'subject'],
  getInvolved: ['Get Involved', 'get_involved_enquiries', 'name', 'area_of_interest'],
  membership: ['Membership', 'membership_applications', 'full_name', 'membership_category'],
  partnership: ['Partnership', 'partnership_enquiries', 'contact_person', 'partnership_area'],
};

function requiresPrivacy(age, created) {
  if (!age) return false;
  const dob = /^(\d{4})-(\d\d)-(\d\d)$/.exec(age);
  if (dob) return Date.UTC(+dob[1] + 18, dob[2] - 1, +dob[3]) > created.getTime();
  const lower = /^(\d{1,3})(?:\s*[-–—+]|$|\s+and above)/i.exec(age);
  return !lower || Number(lower[1]) < 18;
}

export async function notificationFields(type, id) {
  const [form, table, name, purpose] = forms[type];
  const { rows: [row] } = await query('SELECT * FROM ' + table + ' WHERE id=$1', [id]);
  const fields = { Form: form, Reference: row.id, Submitted: row.created_at.toISOString() };
  // Guardian consent and unstructured notes do not identify an authorised contact.
  if (row.guardian_consent || row.guardian_details ||
      requiresPrivacy(row.age_group || row.date_of_birth_or_age_group, row.created_at)) {
    return { ...fields, Summary: 'Contact details withheld for guardian review.' };
  }
  return {
    ...fields, Name: row[name], Phone: row.phone || row.mobile, Email: row.email,
    Location: [row.city, row.region, row.country].filter(Boolean).join(', '),
    Purpose: row[purpose],
    Summary: [row.membership_category && row.area_of_interest, row.participation_method,
      row.organisation_type, (row.message || row.brief) && 'Message provided'].filter(Boolean).join(' · '),
  };
}
