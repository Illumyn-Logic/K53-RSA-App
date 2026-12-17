// Read-only development-input audit. This never imports questions into the app.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '../data/Demo-Mock');
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const data = read('hmv-test-01.json');
const sourceSigns = read('signs.json');
const maintained = JSON.parse(fs.readFileSync(path.resolve(root, '../roadSigns.json'), 'utf8'));
const publishedSigns = Array.isArray(maintained) ? maintained : maintained.signs;
const errors = [];
const note = (condition, message) => { if (!condition) errors.push(message); };
const nonblank = (value) => typeof value === 'string' && value.trim().length > 0;
const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, ' ');
const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const safeFile = (relative) => {
  if (!nonblank(relative) || path.isAbsolute(relative)) return null;
  const resolved = path.resolve(root, relative);
  return resolved.startsWith(root + path.sep) && fs.existsSync(resolved) && fs.statSync(resolved).isFile() ? resolved : null;
};
const counts = (records, key) => records.reduce((result, record) => {
  result[record[key]] = (result[record[key]] || 0) + 1;
  return result;
}, {});
const questions = data.questions;
if (!Array.isArray(questions)) throw new Error('Expected questions array');
const ids = new Set();
const fingerprints = new Map();
const duplicateContent = [];
const illustrations = new Set();
const candidates = new Set();
const unmappedSignIds = new Set();
const multiImageQuestions = [];
for (const q of questions) {
  note(nonblank(q.id) && !ids.has(q.id), `Missing/duplicate ID: ${q.id}`);
  ids.add(q.id);
  note(nonblank(q.question), `Blank prompt: ${q.id}`);
  note(['demo', 'mock'].includes(q.mode), `Unknown mode: ${q.id}`);
  note(['rules', 'signs', 'controls'].includes(q.category), `Unknown category: ${q.id}`);
  note(Number.isSafeInteger(q.number) && q.number > 0, `Invalid source number: ${q.id}`);
  note(Number.isSafeInteger(q.sourcePage) && q.sourcePage > 0, `Missing source page: ${q.id}`);
  const options = Array.isArray(q.options) ? q.options : [];
  note(options.length === 3 && options.map(o => o.id).join(',') === 'A,B,C' && options.every(o => nonblank(o.text)), `Invalid options: ${q.id}`);
  note(new Set(options.map(o => nonblank(o.text) ? normalize(o.text) : '')).size === options.length, `Duplicate option text: ${q.id}`);
  note(options.some(o => o.id === q.suggestedAnswerId), `Invalid suggested answer reference: ${q.id}`);
  note(typeof q.reviewRequired === 'boolean' && nonblank(q.answerStatus), `Missing review metadata: ${q.id}`);
  if (nonblank(q.question)) {
    const fingerprint = normalize(q.question) + '|' + options.map(o => nonblank(o.text) ? normalize(o.text) : '').join('|');
    if (fingerprints.has(fingerprint)) duplicateContent.push([fingerprints.get(fingerprint), q.id]);
    else fingerprints.set(fingerprint, q.id);
  }
  note(Array.isArray(q.illustrations) && Array.isArray(q.signAssetCandidates), `Invalid media arrays: ${q.id}`);
  if ((q.illustrations || []).length > 1) multiImageQuestions.push(q.id);
  for (const relative of q.illustrations || []) {
    illustrations.add(relative);
    note(!!safeFile(relative), `Missing/unsafe illustration: ${q.id}`);
  }
  for (const candidate of q.signAssetCandidates || []) {
    candidates.add(candidate.image);
    note(!!safeFile(candidate.image), `Missing/unsafe candidate: ${q.id}`);
    const sign = sourceSigns.find(s => s.id === candidate.id);
    note(!!sign && sign.image === candidate.image, `Source sign mismatch: ${q.id}/${candidate.id}`);
    if (!publishedSigns.some(s => s.id === candidate.id)) unmappedSignIds.add(candidate.id);
  }
}
for (const mode of ['demo', 'mock']) {
  const records = questions.filter(q => q.mode === mode);
  note(records.every((q, i) => q.number === i + 1), `Nonsequential source numbering in ${mode}`);
}
for (const relative of [...illustrations, ...candidates]) {
  const file = safeFile(relative);
  if (!file) continue;
  const bytes = fs.readFileSync(file);
  note(bytes.length >= 24 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0, `Invalid PNG header: ${relative}`);
}
const rawIndex = path.resolve(root, '../101/signs.json');
const archiveImages = path.resolve(root, '../101/K53-101/images');
const packageImages = path.join(root, 'images');
const pngFiles = (directory) => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? pngFiles(file) : entry.isFile() && entry.name.toLowerCase().endsWith('.png') ? [file] : [];
});
const originalImages = pngFiles(archiveImages);
const copiedSigns = pngFiles(packageImages);
const imageComparison = { archiveImages: originalImages.length, packageSignImages: copiedSigns.length,
  identicalRelativePathAndBytes: 0, differentBytes: [], absentFromArchive: [] };
for (const file of copiedSigns) {
  const relative = path.relative(packageImages, file);
  const original = path.join(archiveImages, relative);
  if (!fs.existsSync(original)) imageComparison.absentFromArchive.push(relative.replaceAll(path.sep, '/'));
  else if (hash(original) === hash(file)) imageComparison.identicalRelativePathAndBytes++;
  else imageComparison.differentBytes.push(relative.replaceAll(path.sep, '/'));
}
const trackedFiles = require('node:child_process').execFileSync('git', ['ls-files', '-z', '--', 'data/Demo-Mock'], { cwd: path.resolve(root, '../..'), encoding: 'utf8' }).split('\0').filter(Boolean);
const report = {
  schemaVersion: data.schemaVersion,
  explicitDatasetId: data.id ?? data.datasetId ?? null,
  questionCount: questions.length,
  uniqueIds: ids.size,
  modes: counts(questions, 'mode'),
  mockCategories: counts(questions.filter(q => q.mode === 'mock'), 'category'),
  answerStatuses: counts(questions, 'answerStatus'),
  allRequireReview: questions.every(q => q.reviewRequired === true),
  sourceProvenanceFields: Object.keys(data.source || {}),
  vehicleEligibilityClaim: data.exam?.vehicleClass ?? null,
  typedQuestionVehicleEligibility: questions.filter(q => Array.isArray(q.learnerCodes)).length,
  illustrationPaths: illustrations.size,
  candidateSignPaths: candidates.size,
  multiImageQuestions,
  normalizedDuplicatePromptAndOptionPairs: duplicateContent,
  candidateIdsAbsentFromMaintainedCatalogue: [...unmappedSignIds],
  sourceSignRecords: sourceSigns.length,
  sourceIndexMatchesOriginalBytes: hash(path.join(root, 'signs.json')) === hash(rawIndex),
  signImageComparison: imageComparison,
  trackedSourceFiles: trackedFiles.length,
  structuralErrors: errors,
  publicationStatus: 'Not approved by this audit: answers, categories, vehicle eligibility, visual equivalence, current exam settings and rights need review',
};
console.log(JSON.stringify(report, null, 2));
process.exitCode = errors.length ? 1 : 0;
