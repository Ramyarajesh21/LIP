import { Router } from 'express';
import { createSubmission } from '../submissions/create.js';
import { validateSubmission } from '../submissions/validation.js';
import { parseOptionalUpload, removeUpload } from '../storage/uploads.js';

export const apiRouter = Router();

apiRouter.get('/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

function submit(formType) {
  return async (request, response, next) => {
    const multipart = request.is('multipart/form-data');
    const uploadAllowed = formType === 'contact' || formType === 'partnership';
    if (multipart && !uploadAllowed) {
      return response.status(415).json({
        error: { code: 'UNSUPPORTED_MEDIA_TYPE', message: 'File uploads are not available for this form.' },
      });
    }
    if (!multipart && !request.is('application/json')) {
      return response.status(415).json({
        error: { code: 'UNSUPPORTED_MEDIA_TYPE', message: 'Submit a JSON or supported multipart request.' },
      });
    }
    let attachment = null;
    let input = request.body;
    if (multipart) {
      try {
        const parsed = await parseOptionalUpload(request, formType === 'contact' ? 'attachment' : 'documents');
        input = parsed.fields;
        attachment = parsed.attachment;
        for (const key of ['privacyConsent', 'updatesOptIn', 'declaration', 'guardianConsent']) {
          if (input[key] === 'true') input[key] = true;
          else if (input[key] === 'false') input[key] = false;
        }
      } catch (error) {
        return next(error);
      }
    }
    const result = validateSubmission(formType, input);
    if (result.errors) {
      await removeUpload(attachment);
      return response.status(422).json({
        error: {
          code: 'VALIDATION_FAILED',
          message: 'One or more fields are invalid.',
          field: result.errors[0].field,
        },
        fields: result.errors,
      });
    }
    try {
      const id = await createSubmission(formType, result.value, attachment);
      const data = { id, status: 'received' };
      if (attachment) data.attachmentStatus = attachment.scanStatus;
      return response.status(201).json({ data });
    } catch (error) {
      await removeUpload(attachment);
      return next(error);
    }
  };
}

apiRouter.post('/contact-enquiries', submit('contact'));
apiRouter.post('/get-involved-enquiries', submit('getInvolved'));
apiRouter.post('/membership-applications', submit('membership'));
apiRouter.post('/partnership-enquiries', submit('partnership'));
