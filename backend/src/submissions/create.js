import { connect } from '../db/pool.js';
import { enqueueEmail, dispatchEmails } from '../notifications/outbox.js';

const specs = {
  contact: {
    table: 'contact_enquiries',
    columns: ['name', 'email', 'mobile', 'name_normalized', 'email_normalized', 'mobile_normalized', 'country', 'preferred_language', 'subject', 'organisation', 'message', 'privacy_consent', 'privacy_consented_at', 'privacy_notice_version', 'updates_opt_in'],
    values: v => [v.name, v.email, v.mobile, v.nameNormalized, v.emailNormalized, v.mobileNormalized, v.country, v.preferredLanguage, v.subject, v.organisation, v.message, v.privacyConsent, new Date(), null, v.updatesOptIn ?? false],
  },
  getInvolved: {
    table: 'get_involved_enquiries',
    columns: ['name', 'email', 'mobile', 'name_normalized', 'email_normalized', 'mobile_normalized', 'country', 'region', 'city', 'preferred_language', 'age_group', 'area_of_interest', 'participation_method', 'skills_and_experience', 'availability', 'message', 'privacy_consent', 'privacy_consented_at', 'privacy_notice_version', 'declaration', 'declaration_consented_at', 'guardian_consent', 'guardian_consented_at'],
    values: v => [v.name, v.email, v.mobile, v.nameNormalized, v.emailNormalized, v.mobileNormalized, v.country, v.region, v.city, v.preferredLanguage, v.ageGroup, v.areaOfInterest, v.participationMethod, v.skillsAndExperience, v.availability, v.message, v.privacyConsent, new Date(), null, v.declaration, new Date(), v.guardianConsent, v.guardianConsent ? new Date() : null],
  },
  membership: {
    table: 'membership_applications',
    columns: ['full_name', 'email', 'mobile', 'name_normalized', 'email_normalized', 'mobile_normalized', 'date_of_birth_or_age_group', 'country', 'region', 'city', 'preferred_language', 'membership_category', 'area_of_interest', 'volunteer_interest', 'guardian_details', 'privacy_consent', 'privacy_consented_at', 'privacy_notice_version', 'declaration', 'declaration_consented_at'],
    values: v => [v.fullName, v.email, v.mobile, v.nameNormalized, v.emailNormalized, v.mobileNormalized, v.dateOfBirthOrAgeGroup, v.country, v.region, v.city, v.preferredLanguage, v.membershipCategory, v.areaOfInterest, v.volunteerInterest, v.guardianDetails, v.privacyConsent, new Date(), null, v.declaration, v.declaration === true ? new Date() : null],
  },
  partnership: {
    table: 'partnership_enquiries',
    columns: ['organisation', 'organisation_type', 'country', 'region', 'city', 'website', 'contact_person', 'designation', 'email', 'phone', 'name_normalized', 'email_normalized', 'mobile_normalized', 'partnership_area', 'brief', 'expected_support', 'privacy_consent', 'privacy_consented_at', 'privacy_notice_version'],
    values: v => [v.organisation, v.organisationType, v.country, v.region, v.city, v.website, v.contactPerson, v.designation, v.email, v.phoneValue, v.nameNormalized, v.emailNormalized, v.mobileNormalized, v.partnershipArea, v.brief, v.expectedSupport, v.privacyConsent, new Date(), null],
  },
};

export async function createSubmission(formType, value, attachment = null) {
  const spec = specs[formType];
  if (!spec) throw new Error('Unknown submission form type');
  const placeholders = spec.columns.map((_, index) => `$${index + 1}`).join(', ');
  const sql = `INSERT INTO ${spec.table} (${spec.columns.join(', ')}) VALUES (${placeholders}) RETURNING id`;

  const attachmentTable = {
    contact: 'contact_enquiry_attachments',
    partnership: 'partnership_enquiry_attachments',
  }[formType];
  if (attachment && !attachmentTable) throw new Error('Attachments are not supported for this form type');
  const client = await connect();
  try {
    await client.query('BEGIN');
    const result = await client.query(sql, spec.values(value));
    const id = result.rows[0].id;
    if (attachment) await client.query(
      `INSERT INTO ${attachmentTable} (submission_id, storage_key, extension, mime_type, size_bytes, sha256, scan_status) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [id, attachment.storageKey, attachment.extension, attachment.mimeType, attachment.sizeBytes, attachment.sha256, attachment.scanStatus],
    );
    await enqueueEmail(client, formType, id);
    await client.query('COMMIT');
    dispatchEmails();
    return id;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}
