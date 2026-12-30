const namePattern = /^\p{L}[\p{L}\p{M}]*(?:[ '\u2019\u02bc\-\u2010\u2011]\p{L}[\p{L}\p{M}]*)*$/u;
const emailPattern = /^[^\s@]+@[^\s@]+(?:\.[^\s@]+)+$/u;

const definitions = {
  contact: {
    fields: ['name', 'email', 'mobile', 'country', 'preferredLanguage', 'subject', 'organisation', 'message', 'privacyConsent', 'updatesOptIn'],
    required: ['name', 'email', 'mobile', 'country', 'preferredLanguage', 'subject'],
  },
  getInvolved: {
    fields: ['name', 'country', 'region', 'city', 'email', 'mobile', 'preferredLanguage', 'ageGroup', 'areaOfInterest', 'participationMethod', 'skillsAndExperience', 'availability', 'message', 'privacyConsent', 'declaration', 'guardianConsent'],
    required: ['name', 'country', 'region', 'city', 'email', 'mobile', 'preferredLanguage', 'ageGroup', 'areaOfInterest', 'participationMethod'],
  },
  membership: {
    fields: ['fullName', 'dateOfBirthOrAgeGroup', 'country', 'region', 'city', 'preferredLanguage', 'email', 'mobile', 'membershipCategory', 'areaOfInterest', 'volunteerInterest', 'guardianDetails', 'privacyConsent', 'declaration'],
    required: ['fullName', 'email', 'mobile'],
  },
  partnership: {
    fields: ['organisation', 'organisationType', 'country', 'region', 'city', 'website', 'contactPerson', 'designation', 'email', 'phone', 'partnershipArea', 'brief', 'expectedSupport', 'privacyConsent'],
    required: ['contactPerson', 'email', 'phone'],
  },
};

const maxLengths = {
  name: 120, fullName: 120, contactPerson: 120, email: 254, mobile: 32, phone: 32,
  country: 100, region: 120, city: 120, preferredLanguage: 80, subject: 120,
  organisation: 200, organisationType: 120, designation: 120, website: 2048,
  ageGroup: 80, areaOfInterest: 160, participationMethod: 80, membershipCategory: 120,
  dateOfBirthOrAgeGroup: 80, partnershipArea: 160, skillsAndExperience: 5000,
  availability: 2000, message: 5000, brief: 5000, expectedSupport: 5000,
  volunteerInterest: 2000, guardianDetails: 2000,
};

function mobileValue(value, field, errors) {
  if (typeof value !== 'string') {
    errors.push({ field, message: 'Enter a valid phone number.' });
    return null;
  }
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/gu, '');
  if (!/^\+?[\d ().-]+$/u.test(trimmed) || digits.length < 7 || digits.length > 15) {
    errors.push({ field, message: 'Enter a phone number with 7 to 15 digits.' });
    return null;
  }
  return { value: trimmed, normalized: `${trimmed.startsWith('+') ? '+' : ''}${digits}` };
}

export function validateSubmission(formType, input) {
  const definition = definitions[formType];
  const errors = [];
  if (!definition) throw new Error('Unknown submission form type');
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { errors: [{ field: 'body', message: 'Request body must be a JSON object.' }] };
  }

  for (const key of Object.keys(input)) {
    if (!definition.fields.includes(key) && !errors.some(error => error.field === 'body')) {
      errors.push({ field: 'body', message: 'Request contains an unsupported field.' });
    }
  }

  const body = {};
  for (const field of definition.fields) {
    const value = input[field];
    if (value === undefined || value === null) {
      if (definition.required.includes(field)) errors.push({ field, message: 'This field is required.' });
      else body[field] = null;
      continue;
    }
    if (['privacyConsent', 'declaration', 'guardianConsent', 'updatesOptIn'].includes(field)) {
      if (typeof value !== 'boolean') errors.push({ field, message: 'Use a boolean value.' });
      else body[field] = value;
      continue;
    }
    if (typeof value !== 'string') {
      errors.push({ field, message: 'Enter a valid text value.' });
      continue;
    }
    const trimmed = value.trim();
    if (!trimmed && definition.required.includes(field)) errors.push({ field, message: 'This field is required.' });
    if (trimmed.length > (maxLengths[field] ?? 5000)) errors.push({ field, message: 'This field is too long.' });
    body[field] = trimmed || null;
  }

  const nameField = formType === 'membership' ? 'fullName' : formType === 'partnership' ? 'contactPerson' : 'name';
  const phoneField = formType === 'partnership' ? 'phone' : 'mobile';
  const rawName = body[nameField]?.normalize('NFKC').trim().replace(/\s+/gu, ' ') ?? null;
  body[nameField] = rawName;
  if (rawName && !namePattern.test(rawName)) errors.push({ field: nameField, message: 'Enter a valid name.' });
  const normalizedName = rawName?.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase() ?? null;

  if (body.email && !emailPattern.test(body.email)) errors.push({ field: 'email', message: 'Enter a valid email address.' });
  const normalizedEmail = body.email?.normalize('NFKC').trim().toLowerCase() ?? null;
  const phone = body[phoneField] ? mobileValue(body[phoneField], phoneField, errors) : null;
  if (formType === 'partnership' && body.website) {
    try {
      const url = new URL(body.website);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('protocol');
    } catch {
      errors.push({ field: 'website', message: 'Enter a complete website URL, including https://.' });
    }
  }

  if (body.privacyConsent !== true) errors.push({ field: 'privacyConsent', message: 'Privacy consent is required.' });
  if (formType === 'getInvolved' && body.declaration !== true) {
    errors.push({ field: 'declaration', message: 'The accuracy declaration is required.' });
  }
  if (formType === 'getInvolved' && body.ageGroup === 'Under 18' && body.guardianConsent !== true) {
    errors.push({ field: 'guardianConsent', message: 'Guardian consent is required for this enquiry.' });
  }

  if (errors.length) return { errors };
  return {
    value: {
      ...body,
      [nameField]: rawName,
      nameNormalized: normalizedName,
      emailNormalized: normalizedEmail,
      phoneField,
      phoneValue: phone.value,
      mobileNormalized: phone.normalized,
    },
  };
}
