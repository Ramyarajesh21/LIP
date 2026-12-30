import test from 'node:test';
import assert from 'node:assert/strict';
import { File } from 'node:buffer';
import { attachmentError, submitForm } from '../src/api/submissionApi.js';

test('accepts approved filename extensions and rejects size, type, and MIME mismatch', () => {
  for (const [extension, type] of [
    ['pdf', 'application/pdf'], ['jpg', 'image/jpeg'], ['jpeg', 'image/jpeg'],
    ['png', 'image/png'], ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ]) {
    assert.equal(attachmentError(new File(['sample'], `sample.${extension}`, { type })), '');
  }
  assert.match(attachmentError(new File(['sample'], 'sample.exe', { type: 'application/octet-stream' })), /Choose a PDF/);
  assert.match(attachmentError(new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'large.pdf', { type: 'application/pdf' })), /10 MiB/);
  assert.match(attachmentError(new File(['sample'], 'sample.pdf', { type: 'text/plain' })), /does not match/);
});

test('sends JSON without an attachment and only accepts confirmed 201 responses', async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return { status: 201, json: async () => ({ data: { id: 'synthetic-id', status: 'received' } }) };
  };
  try {
    const result = await submitForm('contact-enquiries', { name: 'Synthetic Name', privacyConsent: true });
    assert.equal(result.id, 'synthetic-id');
    assert.equal(request.url, '/api/contact-enquiries');
    assert.equal(request.options.headers['Content-Type'], 'application/json');
    assert.equal(JSON.parse(request.options.body).privacyConsent, true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('lets the browser set multipart boundaries and maps duplicate errors safely', async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return { status: 201, json: async () => ({ data: { id: 'synthetic-id', status: 'received', attachmentStatus: 'quarantined' } }) };
  };
  try {
    const file = new File(['%PDF-1.7\n%%EOF'], 'sample.pdf', { type: 'application/pdf' });
    const result = await submitForm('contact-enquiries', { privacyConsent: true }, file, 'attachment');
    assert.equal(result.attachmentStatus, 'quarantined');
    assert.equal(request.options.headers, undefined);
    assert.equal(request.options.body.get('attachment').name, 'sample.pdf');
  } finally {
    globalThis.fetch = originalFetch;
  }
  globalThis.fetch = async () => ({ status: 409 });
  try {
    await assert.rejects(submitForm('contact-enquiries', {}), /same name, email, and mobile/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('maps expected API errors without exposing response internals', async () => {
  const originalFetch = globalThis.fetch;
  const messages = new Map([
    [400, /form data could not be read/], [413, /10 MiB/], [415, /not supported/],
    [422, /required fields and consent/], [429, /Too many attempts/], [503, /temporarily unavailable/],
  ]);
  try {
    for (const [status, expected] of messages) {
      globalThis.fetch = async () => ({ status, json: async () => ({ error: { message: 'private backend detail' } }) });
      await assert.rejects(submitForm('contact-enquiries', {}), expected);
    }
    globalThis.fetch = async () => { throw new Error('network detail'); };
    await assert.rejects(submitForm('contact-enquiries', {}), /Could not connect/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
