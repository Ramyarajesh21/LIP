// Run with --inventory to preview matches. Use --report <path> to choose the
// report location, or --retry-report <path> to reuse verified results.
// LIP_CHROME_PATH overrides the default local Chrome installation.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { createHash } = require('node:crypto');
const { spawn, execFileSync } = require('node:child_process');
const { parse } = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const root = path.resolve(__dirname, '..');
const publicRoot = path.join(root, 'public');
const raster = /\.(png|jpe?g)$/i;
const sourceFilter = '*.{js,jsx,json,css,html,xml,webmanifest,svg}';
const key = value => value.toLowerCase();
const webPath = value => value.replaceAll('\\', '/');
const decoded = value => {
  try { return decodeURIComponent(value); } catch { return value; }
};
const files = (directories, glob) => {
  try {
    return execFileSync('rg', ['--files', ...directories, '-g', glob], { cwd: root, encoding: 'utf8' })
      .trim().split(/\r?\n/).filter(Boolean).map(webPath).sort();
  } catch (error) {
    if (error.status === 1) return [];
    throw error;
  }
};
const dataRoots = {
  'homeContent.js': '/assets/images/home/',
  'content.js': '/assets/images/Program/',
  'communitiesContent.js': '/assets/images/Program/communities/',
  'clubContent.js': '/assets/images/Program/Live-in-peace-club/',
  'educatorContent.js': '/assets/images/Program/LIVE IN PEACE Educator/',
  'volunteerContent.js': '/assets/images/Program/Volunteer-network/',
  'membershipContent.js': '/assets/images/Get involved/Membership/',
  'partnershipContent.js': '/assets/images/Get involved/Partnership/',
  'healthcareAssets.js': '/assets/images/Program/healthcare-professionals/Life-stages/',
};
const dynamicPhotos = {
  'LearningResources.jsx': ['Early Years', 'School Children', 'Adolescents', 'Youth', 'Adults', 'Senior Citizens', 'Families'],
  'HumanityPeace.jsx': [
    'meaning-of-humanity', 'humanity-beyond-differences', 'humanity-education', 'cultural-understanding',
    'youth-global-peace', 'global-community-cooperation', 'peace-through-knowledge',
    'global-responsibility', 'shared-future-cta',
  ],
};
const available = new Set(files(['public'], '*').map(file => file.slice('public'.length)));
const reserved = new Set([...available].map(key));
const duplicates = new Map();
const assets = [...available].filter(file => raster.test(file)).map(url => {
  const data = fs.readFileSync(path.join(publicRoot, url));
  const sha256 = createHash('sha256').update(data).digest('hex');
  const duplicateOf = duplicates.get(sha256);
  duplicates.set(sha256, duplicateOf ?? url);
  const png = data[0] === 0x89 && data.toString('ascii', 1, 4) === 'PNG';
  const format = png ? 'PNG' : data[0] === 0xff && data[1] === 0xd8 ? 'JPEG' : 'other';
  let animated = false;
  if (png) {
    for (let offset = 8; offset + 12 <= data.length; offset += data.readUInt32BE(offset) + 12) {
      if (data.toString('ascii', offset + 4, offset + 8) === 'acTL') { animated = true; break; }
    }
  }
  const stem = url.replace(raster, '');
  const extension = path.extname(url).slice(1).toLowerCase();
  let output = stem + '.webp';
  for (let n = 0; reserved.has(key(output)); n++) {
    output = `${stem}-${extension}${n ? '-' + n : ''}.webp`;
  }
  reserved.add(key(output));
  return {
    url, sourceBytes: data.length, format, sha256, duplicateOf, animated, output, references: [],
    exactColor: /\/logos\/|wheel|framework|ident[io]|certificate(?!-verification)/i.test(url),
  };
});
const byUrl = new Map(assets.map(asset => [asset.url, asset]));
const byLowerUrl = new Map(assets.map(asset => [key(asset.url), asset]));
const sources = new Map();
const unresolved = [];
const caseDifferences = [];

function inventory(file) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  if (!/\.(png|jpe?g)\b/i.test(text)) return;
  sources.set(file, text);
  const filename = path.basename(file);
  const photos = dynamicPhotos[filename] ?? [];
  const bases = [...text.matchAll(/["'`]((?:\/assets\/[^"'`\r\n$]*?\/))(?=["'`]|\$\{)/g)].map(match => decoded(match[1]));
  if (dataRoots[filename]) bases.push(dataRoots[filename]);

  function record(raw, start, end, kind = 'literal') {
    if (raw === 'hero-family.png' && filename === 'homeContent.js') return; // The slideshow already uses WebP.
    if (/^(?:https?:|data:|\/\/)/i.test(raw) || !raw) return;
    const name = decoded(raw);
    const paths = name.startsWith('/') ? [name] : bases.map(base => base + name);
    const direct = [...new Set(paths.map(url => byUrl.get(url) ?? byLowerUrl.get(key(url))).filter(Boolean))];
    const suffix = '/' + key(name);
    const candidates = direct.length || paths.length ? direct : assets.filter(asset => key(asset.url).endsWith(suffix));
    if (candidates.length !== 1) {
      unresolved.push({ file, name, candidates: candidates.map(asset => asset.url) });
      return;
    }
    if (paths.length && !paths.includes(candidates[0].url)) {
      caseDifferences.push({ file, name, asset: candidates[0].url });
    }
    candidates[0].references.push({ file, start, end, raw, kind });
  }

  function inspect(raw, start) {
    if (!/\.(png|jpe?g)\b/i.test(raw) && !photos.includes(raw)) return;
    if (photos.includes(raw)) {
      record(raw + '.jpg', start, start + raw.length, 'dynamic');
    } else if (raster.test(raw) && !raw.startsWith('.') && !/\s\d+x,/.test(raw)) {
      record(raw, start, start + raw.length);
    } else if (raw !== '.jpg') {
      for (const match of raw.matchAll(/(?:https?:\/\/|\/\/|\/assets\/)[^"'(),\r\n]*?\.(?:png|jpe?g)(?=\b)/gi)) {
        record(match[0], start + match.index, start + match.index + match[0].length);
      }
    }
  }

  if (/\.(js|jsx|json)$/.test(file)) {
    const json = file.endsWith('.json');
    const ast = parse(json ? '(' + text + ')' : text, { sourceType: 'module', plugins: ['jsx'] });
    traverse(ast, {
      StringLiteral({ node }) { inspect(text.slice(node.start + 1 - Number(json), node.end - 1 - Number(json)), node.start + 1 - Number(json)); },
      TemplateElement({ node }) { inspect(node.value.raw, node.start - Number(json)); },
    });
    if (photos.length) {
      for (const asset of assets) {
        for (const ref of asset.references) {
          if (ref.file === file && ref.kind === 'dynamic') ref.raw = text.slice(ref.start, ref.end);
        }
      }
    }
  } else {
    for (const match of text.matchAll(/(?:https?:\/\/|\/\/|\/assets\/)[^"'(),<>\r\n]*?\.(?:png|jpe?g)\b/gi)) {
      record(match[0], match.index, match.index + match[0].length);
    }
  }
}

for (const file of ['index.html', ...files(['src', 'public'], sourceFilter)]) inventory(file);

function shouldEncode(asset) {
  if (asset.animated) return 'animated';
  if (asset.format === 'other') return 'unsupported file format';
  if (!asset.references.length) return 'no active source reference found';
  if (/\/favicon-/i.test(asset.url)) return 'existing PNG favicon compatibility';
  return '';
}

function planReferenceUpdates(converted) {
  const updated = new Map();
  for (const [file, original] of sources) {
    const edits = [];
    const dynamic = assets.flatMap(asset => asset.references
      .filter(ref => ref.file === file && ref.kind === 'dynamic').map(ref => [ref, asset]));
    for (const asset of converted) {
      for (const ref of asset.references.filter(item => item.file === file && item.kind === 'literal')) {
        const originalName = path.posix.basename(asset.url);
        const outputName = path.posix.basename(asset.output);
        const suffix = outputName.slice(originalName.replace(raster, '').length);
        edits.push({ ...ref, value: ref.raw.replace(raster, suffix) });
      }
    }
    if (dynamic.some(([, asset]) => converted.includes(asset))) {
      for (const [ref, asset] of dynamic) {
        edits.push({ ...ref, value: path.posix.basename(converted.includes(asset) ? asset.output : asset.url) });
      }
      const variable = file.endsWith('HumanityPeace.jsx') ? 'name' : 'photos[i]';
      const expression = variable + "+'.jpg'";
      const start = original.indexOf(expression);
      if (start < 0 || new Set(dynamic.map(([ref]) => ref.raw)).size !== dynamicPhotos[path.basename(file)].length) {
        throw Error('Incomplete dynamic image inventory in ' + file);
      }
      edits.push({ start, end: start + expression.length, value: variable });
    }
    if (!edits.length) continue;
    let next = original;
    let previous = original.length;
    for (const { start, end, value } of edits.sort((a, b) => b.start - a.start)) {
      if (end > previous) throw Error('Overlapping replacements in ' + file);
      next = next.slice(0, start) + value + next.slice(end);
      previous = start;
    }
    if (fs.readFileSync(path.join(root, file), 'utf8') !== original) throw Error('Source changed during processing: ' + file);
    updated.set(file, next);
  }
  return updated;
}

async function encodeInBrowser() {
  const read = async (url, options) => {
    const response = await fetch(url, options);
    if (!response.ok) throw Error(response.status + ' ' + url);
    return response;
  };
  const jobs = await (await read('/jobs')).json();
  const result = (index, data) => read('/result/' + index, { method: 'POST', body: JSON.stringify(data) });
  function compare(original, encoded, width, height) {
    const tileErrors = new Float64Array(64);
    const tileCounts = new Uint32Array(64);
    let transparent = false, alphaExact = true, maxError = 0, error = 0, channels = 0;
    const stride = width * 4;
    for (let y = 0; y < height; y++) {
      const tileRow = Math.floor(y * 8 / height) * 8;
      for (let x = 0; x < width; x++) {
        const position = y * stride + x * 4;
        const alpha = original[position + 3];
        if (alpha !== 255) transparent = true;
        if (alpha !== encoded[position + 3]) alphaExact = false;
        if (!alpha) continue;
        const tile = tileRow + Math.floor(x * 8 / width);
        for (let c = 0; c < 3; c++) {
          const delta = Math.abs(original[position + c] - encoded[position + c]);
          maxError = Math.max(maxError, delta);
          tileErrors[tile] += delta * delta;
          error += delta * delta;
        }
        tileCounts[tile] += 3;
        channels += 3;
      }
    }
    const psnr = (mse) => mse ? 10 * Math.log10(255 * 255 / mse) : 99;
    return { transparent, alphaExact, maxError, psnr: psnr(error / channels),
      worstTilePsnr: Math.min(...Array.from(tileErrors, (sum, i) => psnr(sum / tileCounts[i]))) };
  }
  async function processImage(job, index) {
    if (job.cached) return;
    const bitmap = await createImageBitmap(await (await read('/source/' + index)).blob(), { imageOrientation: 'from-image' });
    const { width, height } = bitmap;
    if (job.skip) {
      bitmap.close();
      await result(index, { width, height, status: job.skip });
      return;
    }
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    const original = context.getImageData(0, 0, width, height).data;
    let status = 'quality or transparency check';
    for (const quality of job.exactColor ? [1] : [.82, .87, .91, .96, 1]) {
      const blob = await canvas.convertToBlob({ type: 'image/webp', quality });
      if (blob.type !== 'image/webp') throw Error('WebP encoder unavailable');
      if (blob.size >= job.bytes) { status = 'WebP not smaller at verified quality'; break; }
      const image = await createImageBitmap(blob);
      if (image.width !== width || image.height !== height) throw Error('Dimensions changed');
      const checkCanvas = new OffscreenCanvas(width, height);
      const checkContext = checkCanvas.getContext('2d', { willReadFrequently: true });
      checkContext.drawImage(image, 0, 0);
      image.close();
      const metrics = compare(original, checkContext.getImageData(0, 0, width, height).data, width, height);
      const pass = metrics.alphaExact && (job.exactColor ? metrics.maxError <= 2 :
        metrics.psnr >= 37 && metrics.worstTilePsnr >= 30);
      if (pass) {
        await read('/output/' + index, { method: 'POST', body: blob });
        await result(index, { width, height, status: 'converted', bytes: blob.size, quality, ...metrics });
        return;
      }
      status = 'quality or transparency check';
    }
    await result(index, { width, height, status });
  }
  let cursor = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (cursor < jobs.length) {
      const index = cursor++;
      try {
        await processImage(jobs[index], index);
      } catch (error) {
        await result(index, { status: 'processing error', message: String(error) });
      }
    }
  }));
  await read('/done', { method: 'POST' });
}

function main() {
  if (process.argv.includes('--inventory')) {
    console.log(JSON.stringify({ assets: assets.length, referenced: assets.filter(asset => asset.references.length).length, unresolved, caseDifferences }, null, 2));
    return;
  }
  if (unresolved.length) {
    throw Error('Resolve ambiguous or missing image references before converting. Run with --inventory for details.');
  }
  const reportArgument = process.argv.indexOf('--report');
  const retryArgument = process.argv.indexOf('--retry-report');
  const prior = retryArgument < 0 ? null : JSON.parse(fs.readFileSync(process.argv[retryArgument + 1], 'utf8'));
  const reused = new Set();
  if (prior) {
    const previousAssets = new Map(prior.assets.map(asset => [asset.url, asset]));
    for (const asset of assets) {
      const previous = previousAssets.get(asset.url);
      if (!previous || previous.sha256 !== asset.sha256) continue;
      if (previous.result.status === 'converted') {
        if (asset.references.length || !available.has(previous.output)) continue;
        asset.output = previous.output;
        asset.references = previous.references;
      } else if (shouldEncode(asset) !== previous.result.status &&
          !(previous.result.status === 'quality or transparency check' && asset.exactColor)) {
        continue;
      }
      asset.result = previous.result;
      reused.add(asset.url);
    }
  }
  const report = reportArgument < 0
    ? path.join(os.tmpdir(), `lip-image-optimization-${Date.now()}.json`)
    : path.resolve(process.argv[reportArgument + 1]);
  const chrome = process.env.LIP_CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const pendingOutputs = new Map();
  let complete = false;
  let browser;
  const server = http.createServer(async (request, response) => {
    try {
      const url = request.url;
      if (url === '/') {
        response.setHeader('Content-Type', 'text/html');
        response.end('<script async src="/hold"></script><script>(' + encodeInBrowser + ')()</script>');
        return;
      }
      if (url === '/hold') return;
      if (url === '/jobs') {
        response.end(JSON.stringify(assets.map(asset => ({
          bytes: asset.sourceBytes, skip: shouldEncode(asset), exactColor: asset.exactColor, cached: reused.has(asset.url),
        }))));
        return;
      }
      if (url === '/done' && request.method === 'POST') {
        if (assets.some(asset => !asset.result)) throw Error('Incomplete browser results');
        const changed = assets.filter(asset => asset.result.status === 'converted');
        const created = changed.filter(asset => !reused.has(asset.url));
        const edits = planReferenceUpdates(created);
        for (const asset of created) {
          const data = pendingOutputs.get(asset.url);
          if (data?.length !== asset.result.bytes || data.toString('ascii', 8, 12) !== 'WEBP') throw Error('Invalid encoded data');
          if (fs.existsSync(path.join(publicRoot, asset.output))) throw Error('Output path already exists: ' + asset.output);
        }
        for (const asset of created) {
          const data = pendingOutputs.get(asset.url);
          fs.writeFileSync(path.join(publicRoot, asset.output), data, { flag: 'wx' });
        }
        for (const [file, next] of edits) fs.writeFileSync(path.join(root, file), next);
        const updated = [...new Set([...(prior?.updated ?? []), ...edits.keys()])].sort();
        const counts = {};
        for (const asset of assets) counts[asset.result.status] = (counts[asset.result.status] ?? 0) + 1;
        const summary = {
          inspected: assets.length, referenced: assets.filter(asset => asset.references.length).length,
          duplicates: assets.filter(asset => asset.duplicateOf).length,
          allOriginalBytes: assets.reduce((sum, asset) => sum + asset.sourceBytes, 0), counts,
          convertedOriginalBytes: changed.reduce((sum, asset) => sum + asset.sourceBytes, 0),
          convertedWebPBytes: changed.reduce((sum, asset) => sum + asset.result.bytes, 0),
          updated, unresolved,
        };
        fs.writeFileSync(report, JSON.stringify({ ...summary, assets }, null, 2));
        console.log(JSON.stringify({ ...summary, report }, null, 2));
        complete = true;
        response.end();
        setTimeout(() => browser.kill(), 300);
        return;
      }
      const route = /^\/(source|output|result)\/(\d+)$/.exec(url);
      const asset = route && assets[Number(route[2])];
      if (!asset) { response.writeHead(404).end(); return; }
      if (route[1] === 'source' && request.method === 'GET') {
        response.setHeader('Content-Type', asset.format === 'JPEG' ? 'image/jpeg' : 'image/png');
        response.end(fs.readFileSync(path.join(publicRoot, asset.url)));
        return;
      }
      if (request.method !== 'POST') { response.writeHead(405).end(); return; }
      const chunks = [];
      for await (const chunk of request) chunks.push(chunk);
      const data = Buffer.concat(chunks);
      if (route[1] === 'output' && !shouldEncode(asset) && data.length < asset.sourceBytes) pendingOutputs.set(asset.url, data);
      if (route[1] === 'result') asset.result = JSON.parse(data.toString());
      response.end();
    } catch (error) {
      console.error(error);
      response.writeHead(500).end();
      browser?.kill();
    }
  });
  server.listen(0, '127.0.0.1', () => {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'lip-webp-'));
    browser = spawn(chrome, ['--headless', '--no-first-run', '--no-default-browser-check',
      '--user-data-dir=' + profile, '--timeout=240000', '--dump-dom', 'http://127.0.0.1:' + server.address().port],
    { windowsHide: true, stdio: ['ignore', 'ignore', 'inherit'] });
    browser.on('error', error => { console.error(error); server.closeAllConnections(); server.close(); process.exitCode = 1; });
    browser.on('exit', () => { server.closeAllConnections(); server.close(); process.exitCode = complete ? 0 : 1; });
  });
}

main();
