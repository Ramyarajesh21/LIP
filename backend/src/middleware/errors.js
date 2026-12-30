import { mapDatabaseError } from './databaseErrors.js';

export function notFound(_request, response) {
  response.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Resource not found.' },
  });
}

export function errorHandler(error, _request, response, _next) {
  if ([400, 413, 415, 422].includes(error?.status) && typeof error?.publicCode === 'string') {
    return response.status(error.status).json({
      error: { code: error.publicCode, message: error.message },
    });
  }

  if (error?.type === 'entity.parse.failed') {
    return response.status(400).json({
      error: { code: 'MALFORMED_REQUEST', message: 'Request body is malformed.' },
    });
  }

  if (error?.type === 'entity.too.large') {
    return response.status(413).json({
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request payload is too large.' },
    });
  }

  const mapped = mapDatabaseError(error);
  return response.status(mapped.status).json(mapped.body);
}
