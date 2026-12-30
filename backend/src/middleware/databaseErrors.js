const duplicateConstraints = new Set([
  'contact_enquiries_identity_unique',
  'get_involved_enquiries_identity_unique',
  'membership_applications_identity_unique',
  'partnership_enquiries_identity_unique',
]);

export function mapDatabaseError(error) {
  if (error?.code === '23505' && duplicateConstraints.has(error.constraint)) {
    return {
      status: 409,
      body: {
        error: {
          code: 'DUPLICATE_SUBMISSION',
          message: 'A submission with the same name, email, and mobile already exists for this form.',
          field: 'name',
        },
      },
    };
  }

  const code = error?.code ?? '';
  if (code === 'DATABASE_NOT_CONFIGURED' || code === '42P01' || code === '57P03' ||
      code === 'ECONNREFUSED' || code === 'ETIMEDOUT' || code === 'ENOTFOUND' ||
      code === 'EHOSTUNREACH' || code.startsWith('08')) {
    return {
      status: 503,
      body: { error: { code: 'PERSISTENCE_UNAVAILABLE', message: 'Submission service is not available.' } },
    };
  }

  return {
    status: 500,
    body: { error: { code: 'INTERNAL_ERROR', message: 'An internal error occurred.' } },
  };
}
