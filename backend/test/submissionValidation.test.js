import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSubmission } from '../src/submissions/validation.js';
import { mapDatabaseError } from '../src/middleware/databaseErrors.js';

test('normalizes composite identity without reducing duplicate identity fields', () => {
  const result = validateSubmission('contact', {
    name: '  Ada   Lovelace ',
    email: ' ADA@EXAMPLE.COM ',
    mobile: '+1 (202) 555-0100',
    country: 'US',
    preferredLanguage: 'English',
    subject: 'General enquiry',
    privacyConsent: true,
  });

  assert.equal(result.value.nameNormalized, 'ada lovelace');
  assert.equal(result.value.emailNormalized, 'ada@example.com');
  assert.equal(result.value.mobileNormalized, '+12025550100');
});

test('requires guardian consent for an under-18 get-involved enquiry', () => {
  const result = validateSubmission('getInvolved', {
    name: 'Asha Rao', country: 'IN', region: 'KA', city: 'Mysuru',
    email: 'asha@example.org', mobile: '98765 43210', preferredLanguage: 'English',
    ageGroup: 'Under 18', areaOfInterest: 'Learning', participationMethod: 'Online',
    privacyConsent: true, declaration: true,
  });

  assert.ok(result.errors.some(error => error.field === 'guardianConsent'));
});

test('uses partnership contact person and phone for required identity', () => {
  const result = validateSubmission('partnership', {
    contactPerson: 'Ravi Kumar', email: 'ravi@example.org', phone: '98765-43210',
    privacyConsent: true,
  });

  assert.equal(result.value.nameNormalized, 'ravi kumar');
  assert.equal(result.value.mobileNormalized, '9876543210');
});

test('maps only the form composite unique index to duplicate conflict', () => {
  assert.equal(mapDatabaseError({ code: '23505', constraint: 'contact_enquiries_identity_unique' }).status, 409);
  assert.equal(mapDatabaseError({ code: '23505', constraint: 'some_email_only_index' }).status, 500);
});
