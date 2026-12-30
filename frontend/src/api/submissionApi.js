const configuredBase = import.meta.env?.VITE_API_BASE_URL?.trim();
const apiBase = (configuredBase || '/api').replace(/\/+$/u, '');
const maxAttachmentBytes = 10 * 1024 * 1024;
const attachmentMimes = Object.freeze({
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
});

export class SubmissionError extends Error {
  constructor(message, code = 'SUBMISSION_ERROR') {
    super(message);
    this.name = 'SubmissionError';
    this.code = code;
  }
}

export function attachmentError(file) {
  if (!file || file.size === 0) return '';
  if (file.size > maxAttachmentBytes) return 'Choose a file no larger than 10 MiB.';
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!extension || !attachmentMimes[extension] || /[\\/\0\x00-\x1f\x7f]/u.test(file.name)) {
    return 'Choose a PDF, JPG, JPEG, PNG, or DOCX file.';
  }
  if (file.type && file.type.toLowerCase() !== attachmentMimes[extension]) {
    return 'The selected file type does not match its extension.';
  }
  return '';
}

function statusMessage(status) {
  switch (status) {
    case 400: return 'Some form data could not be read. Please review the form and try again.';
    case 409: return 'A submission with the same name, email, and mobile already exists for this form.';
    case 413: return 'The attachment exceeds the 10 MiB or one-file limit.';
    case 415: return 'The attachment format or contents are not supported.';
    case 422: return 'Please review the required fields and consent, then try again.';
    case 429: return 'Too many attempts. Please wait and try again.';
    case 503: return 'Submissions are temporarily unavailable. Please try again later.';
    default: return 'The submission could not be completed. Please try again later.';
  }
}

export async function submitForm(endpoint, payload, file = null, fileField = '') {
  const url = `${apiBase}/${endpoint.replace(/^\/+/, '')}`;
  const options = { method: 'POST' };
  if (file && file.size > 0) {
    const error = attachmentError(file);
    if (error) throw new SubmissionError(error, 'INVALID_ATTACHMENT');
    const extension = file.name.split('.').pop().toLowerCase();
    const body = new FormData();
    for (const [key, value] of Object.entries(payload)) {
      if (value !== undefined && value !== null) body.append(key, typeof value === 'boolean' ? String(value) : value);
    }
    body.append(fileField, new Blob([file], { type: attachmentMimes[extension] }), file.name);
    options.body = body;
  } else {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(payload);
  }

  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new SubmissionError('Could not connect to the submission service. Check your connection and try again.', 'NETWORK_ERROR');
  }
  if (response.status !== 201) throw new SubmissionError(statusMessage(response.status), `HTTP_${response.status}`);
  let result;
  try { result = await response.json(); } catch {
    throw new SubmissionError('The submission service returned an unexpected response.', 'INVALID_RESPONSE');
  }
  if (typeof result?.data?.id !== 'string' || !result.data.id) {
    throw new SubmissionError('The submission service returned an unexpected response.', 'INVALID_RESPONSE');
  }
  return result.data;
}
