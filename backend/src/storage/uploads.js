import Busboy from 'busboy';
import yauzl from 'yauzl';
import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { chmod, mkdir, open, rename, rm, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_FIELDS = 32;
const mimeByExtension = Object.freeze({
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
});

export class UploadError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.publicCode = code;
  }
}

function uploadError(status, code, message) {
  return new UploadError(status, code, message);
}

async function ensurePrivateDirectory() {
  const defaultDirectory = path.join(os.homedir(), '.live-in-peace', 'private-upload-quarantine');
  const directory = path.resolve(process.env.UPLOAD_DIR || defaultDirectory);
  const publicDirectory = path.resolve(fileURLToPath(new URL('../../../frontend/public', import.meta.url)));
  const relative = path.relative(publicDirectory, directory);
  if (relative === '' || (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative))) {
    throw new Error('Private upload storage cannot be inside the public asset directory');
  }

  await mkdir(directory, { recursive: true, mode: 0o700 });
  await chmod(directory, 0o700);
  if (process.platform === 'win32') {
    const principal = execFileSync('whoami', [], { encoding: 'utf8', windowsHide: true }).trim();
    execFileSync('icacls', [directory, '/inheritance:r', '/grant:r', `${principal}:(OI)(CI)F`, '/grant:r', 'NT AUTHORITY\\SYSTEM:(OI)(CI)F'], { stdio: 'ignore', windowsHide: true });
  }
  return directory;
}

function validateClientName(filename) {
  if (!filename || filename.length > 255 || /[\\/\0\x00-\x1f\x7f]/u.test(filename)) {
    throw uploadError(415, 'UNSUPPORTED_ATTACHMENT', 'Attachment filename or format is not accepted.');
  }
  const extension = path.extname(filename).slice(1).toLowerCase();
  const expectedMime = mimeByExtension[extension];
  if (!expectedMime) throw uploadError(415, 'UNSUPPORTED_ATTACHMENT', 'Attachment format is not accepted.');
  return { extension, expectedMime };
}

function crc32(buffer, crc = 0xffffffff) {
  let value = crc;
  for (const byte of buffer) {
    value ^= byte;
    for (let bit = 0; bit < 8; bit += 1) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
  }
  return value >>> 0;
}

function inspectDocx(filePath) {
  return new Promise((resolve, reject) => {
    yauzl.open(filePath, { lazyEntries: true, validateEntrySizes: true }, (openError, zip) => {
      if (openError || !zip) return reject(uploadError(415, 'INVALID_ATTACHMENT', 'Attachment content is invalid.'));
      const names = new Set();
      const requiredContents = new Map();
      let entries = 0;
      let totalExpanded = 0;
      let settled = false;
      const fail = () => {
        if (settled) return;
        settled = true;
        zip.close();
        reject(uploadError(415, 'INVALID_ATTACHMENT', 'DOCX attachment is not a valid Office Open XML document.'));
      };

      zip.on('error', fail);
      zip.on('entry', entry => {
        entries += 1;
        totalExpanded += entry.uncompressedSize;
        if (entries > 2000 || totalExpanded > 50 * 1024 * 1024 || entry.uncompressedSize > 25 * 1024 * 1024 ||
            entry.fileName.startsWith('/') || entry.fileName.includes('\\') || entry.fileName.split('/').includes('..')) return fail();
        names.add(entry.fileName);
        if (['[Content_Types].xml', '_rels/.rels', 'word/document.xml'].includes(entry.fileName) && entry.uncompressedSize > 2 * 1024 * 1024) return fail();
        zip.openReadStream(entry, (streamError, stream) => {
          if (streamError || !stream) return fail();
          let size = 0;
          let checksum = 0xffffffff;
          const chunks = [];
          stream.on('data', chunk => {
            size += chunk.length;
            checksum = crc32(chunk, checksum);
            if (['[Content_Types].xml', '_rels/.rels', 'word/document.xml'].includes(entry.fileName)) chunks.push(chunk);
          });
          stream.on('error', fail);
          stream.on('end', () => {
            if (size !== entry.uncompressedSize || ((checksum ^ 0xffffffff) >>> 0) !== entry.crc32) return fail();
            if (chunks.length) requiredContents.set(entry.fileName, Buffer.concat(chunks).toString('utf8'));
            zip.readEntry();
          });
        });
      });
      zip.on('end', () => {
        if (settled) return;
        const types = requiredContents.get('[Content_Types].xml') ?? '';
        const relationships = requiredContents.get('_rels/.rels') ?? '';
        const document = requiredContents.get('word/document.xml') ?? '';
        const valid = names.has('[Content_Types].xml') && names.has('_rels/.rels') && names.has('word/document.xml') &&
          types.includes('application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml') &&
          relationships.includes('/officeDocument') && relationships.includes('word/document.xml') &&
          /<(?:[\w.-]+:)?document\b/u.test(document);
        settled = true;
        if (valid) resolve();
        else reject(uploadError(415, 'INVALID_ATTACHMENT', 'DOCX attachment is not a valid Office Open XML document.'));
      });
      zip.readEntry();
    });
  });
}

async function inspectFile(filePath, extension, declaredMime) {
  if (declaredMime.toLowerCase() !== mimeByExtension[extension]) {
    throw uploadError(415, 'UNSUPPORTED_ATTACHMENT', 'Attachment type does not match its file extension.');
  }
  const descriptor = await open(filePath, 'r');
  const signature = Buffer.alloc(16);
  const fileSize = (await descriptor.stat()).size;
  try {
    const { bytesRead } = await descriptor.read(signature, 0, signature.length, 0);
    const bytes = signature.subarray(0, bytesRead);
    const tailLength = Math.min(fileSize, 2048);
    const tail = Buffer.alloc(tailLength);
    await descriptor.read(tail, 0, tailLength, fileSize - tailLength);
    const validSignature = extension === 'pdf' ? bytes.subarray(0, 5).toString() === '%PDF-' && tail.includes(Buffer.from('%%EOF')) :
      extension === 'jpg' || extension === 'jpeg' ? fileSize >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff && tail.includes(Buffer.from([0xff, 0xd9])) :
      extension === 'png' ? fileSize >= 45 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) && bytes.subarray(12, 16).toString() === 'IHDR' && tail.includes(Buffer.from('IEND')) :
      extension === 'docx' ? bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04 : false;
    if (!validSignature) throw uploadError(415, 'INVALID_ATTACHMENT', 'Attachment content does not match its declared type.');
  } finally {
    await descriptor.close();
  }
  if (extension === 'docx') await inspectDocx(filePath);
}

async function hashFile(filePath) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(filePath)) hash.update(chunk);
  return hash.digest('hex');
}

export async function removeUpload(attachment) {
  if (attachment?.path) await rm(attachment.path, { force: true }).catch(() => {});
}

export async function parseOptionalUpload(request, expectedFileField) {
  const directory = await ensurePrivateDirectory();
  let parser;
  try {
    parser = Busboy({
      headers: request.headers,
      limits: { files: 1, fields: MAX_FIELDS, parts: MAX_FIELDS + 1, fileSize: MAX_FILE_BYTES, fieldSize: 10 * 1024, headerPairs: 100 },
    });
  } catch {
    throw uploadError(400, 'MALFORMED_MULTIPART', 'Multipart request is malformed.');
  }

  return new Promise((resolve, reject) => {
    const fields = Object.create(null);
    let fileCount = 0;
    let tempPath;
    let outputPromise;
    let failure;
    let fileInfo;
    let finished = false;
    const fail = error => { failure ??= error; };
    const cleanup = async () => { if (tempPath) await rm(tempPath, { force: true }).catch(() => {}); };

    parser.on('field', (name, value, info) => {
      if (info.valueTruncated) return fail(uploadError(413, 'PAYLOAD_TOO_LARGE', 'Multipart field is too large.'));
      if (Object.hasOwn(fields, name)) return fail(uploadError(422, 'VALIDATION_FAILED', 'Duplicate multipart field.'));
      fields[name] = value;
    });
    parser.on('file', (name, stream, info) => {
      fileCount += 1;
      if (fileCount > 1) {
        stream.resume();
        return fail(uploadError(413, 'PAYLOAD_TOO_LARGE', 'Only one attachment is allowed.'));
      }
      if (name !== expectedFileField) {
        stream.resume();
        return fail(uploadError(422, 'VALIDATION_FAILED', 'Attachment field is not accepted.'));
      }
      if (!info.filename) {
        stream.resume();
        return;
      }
      let allowed;
      try { allowed = validateClientName(info.filename); }
      catch (error) { stream.resume(); return fail(error); }
      if (!info.mimeType || info.mimeType.toLowerCase() !== allowed.expectedMime) {
        stream.resume();
        return fail(uploadError(415, 'UNSUPPORTED_ATTACHMENT', 'Attachment type does not match its file extension.'));
      }
      tempPath = path.join(directory, `${randomUUID()}.part`);
      fileInfo = { extension: allowed.extension, mimeType: allowed.expectedMime };
      const output = createWriteStreamSafe(tempPath);
      stream.on('limit', () => fail(uploadError(413, 'PAYLOAD_TOO_LARGE', 'Attachment exceeds the 10 MB limit.')));
      outputPromise = new Promise((done, failed) => {
        output.once('finish', done);
        output.once('error', failed);
        stream.once('error', failed);
      });
      stream.pipe(output);
    });
    parser.on('filesLimit', () => fail(uploadError(413, 'PAYLOAD_TOO_LARGE', 'Only one attachment is allowed.')));
    parser.on('fieldsLimit', () => fail(uploadError(422, 'VALIDATION_FAILED', 'Too many multipart fields.')));
    parser.on('partsLimit', () => fail(uploadError(422, 'VALIDATION_FAILED', 'Too many multipart parts.')));
    parser.on('error', () => fail(uploadError(400, 'MALFORMED_MULTIPART', 'Multipart request is malformed.')));
    request.once('aborted', () => fail(uploadError(400, 'MALFORMED_MULTIPART', 'Multipart request was interrupted.')));
    parser.once('close', async () => {
      if (finished) return;
      finished = true;
      try {
        if (outputPromise) await outputPromise;
        if (failure) throw failure;
        if (!tempPath) return resolve({ fields, attachment: null });
        if (request.aborted) throw uploadError(400, 'MALFORMED_MULTIPART', 'Multipart request was interrupted.');
        const details = await stat(tempPath);
        if (!details.size || details.size > MAX_FILE_BYTES) throw uploadError(413, 'PAYLOAD_TOO_LARGE', 'Attachment exceeds the 10 MB limit.');
        await inspectFile(tempPath, fileInfo.extension, fileInfo.mimeType);
        const storageKey = randomUUID();
        const finalPath = path.join(directory, `${storageKey}.${fileInfo.extension}`);
        await rename(tempPath, finalPath);
        tempPath = finalPath;
        resolve({
          fields,
          attachment: {
            path: finalPath,
            storageKey,
            extension: fileInfo.extension,
            mimeType: fileInfo.mimeType,
            sizeBytes: details.size,
            sha256: await hashFile(finalPath),
            scanStatus: 'quarantined',
          },
        });
      } catch (error) {
        await cleanup();
        reject(error);
      }
    });
    request.pipe(parser);
  });
}

function createWriteStreamSafe(filePath) {
  return createWriteStream(filePath, { flags: 'wx', mode: 0o600 });
}
