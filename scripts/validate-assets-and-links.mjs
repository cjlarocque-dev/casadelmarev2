import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const projectRoot = process.cwd();
const sourceRoots = ['app', 'lib'];
const sourceExtensions = new Set(['.css', '.js', '.jsx', '.mjs', '.ts', '.tsx']);

function walk(directory) {
  if (!fs.existsSync(directory)) return [];

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(entryPath);
    return sourceExtensions.has(path.extname(entry.name)) ? [entryPath] : [];
  });
}

function relativePath(filePath) {
  return path.relative(projectRoot, filePath).replaceAll(path.sep, '/');
}

function lineNumber(source, index) {
  return source.slice(0, index).split('\n').length;
}

function addReference(references, value, filePath, source, index) {
  references.push({
    value,
    file: relativePath(filePath),
    line: lineNumber(source, index),
  });
}

const sourceFiles = sourceRoots.flatMap((root) => walk(path.join(projectRoot, root)));
const assetReferences = [];
const linkReferences = [];
const ids = new Set();

for (const filePath of sourceFiles) {
  const source = fs.readFileSync(filePath, 'utf8');

  for (const match of source.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)) {
    ids.add(match[1]);
  }

  for (const match of source.matchAll(/(?:^|[^\w$])\/?pictures\/[A-Za-z0-9._/-]+/g)) {
    const valueStart = match[0].indexOf('pictures/');
    const value = match[0].slice(valueStart);
    const start = match.index + valueStart;
    const followingText = source.slice(start + value.length, start + value.length + 2);

    // Ignore the dynamic path builder in ImageGallery.
    if (value.endsWith('/') || followingText === '${') continue;
    addReference(assetReferences, value.replace(/^\//, ''), filePath, source, start);
  }

  for (const match of source.matchAll(/\bhref\s*(?:=|:)\s*(?:["']([^"']+)["']|`([^`]+)`)/g)) {
    const value = match[1] ?? match[2];
    if (value.startsWith('/') || value.startsWith('#')) {
      addReference(linkReferences, value, filePath, source, match.index);
    }
  }
}

const routePaths = new Set();
for (const filePath of walk(path.join(projectRoot, 'app'))) {
  const normalized = relativePath(filePath);
  if (!normalized.endsWith('/page.tsx') && !normalized.endsWith('/page.ts') && !normalized.endsWith('/route.ts')) {
    continue;
  }

  let route = normalized
    .replace(/^app\//, '/')
    .replace(/\/(?:page|route)\.(?:tsx|ts)$/, '')
    .replace(/\/index\.html$/, '/index.html');

  if (route === '/page.tsx' || route === '/page.ts') route = '/';
  if (route.includes('[') || route.includes('(')) continue;
  routePaths.add(route || '/');
}

const errors = [];
const seenAssets = new Set();

for (const reference of assetReferences) {
  const key = `${reference.file}:${reference.line}:${reference.value}`;
  if (seenAssets.has(key)) continue;
  seenAssets.add(key);

  const assetPath = path.join(projectRoot, 'public', reference.value.replace(/^pictures\//, 'pictures/'));
  if (!fs.existsSync(assetPath)) {
    errors.push(`${reference.file}:${reference.line} missing asset ${reference.value}`);
  }
}

const seenLinks = new Set();
for (const reference of linkReferences) {
  const [pathPart, hashPart] = reference.value.split('#');
  const route = pathPart || '/';
  const key = `${reference.file}:${reference.line}:${reference.value}`;
  if (seenLinks.has(key)) continue;
  seenLinks.add(key);

  if (!routePaths.has(route)) {
    errors.push(`${reference.file}:${reference.line} missing route ${reference.value}`);
    continue;
  }

  if (hashPart && !ids.has(hashPart)) {
    errors.push(`${reference.file}:${reference.line} missing anchor ${reference.value}`);
  }
}

if (errors.length > 0) {
  console.error(`Asset/link validation failed with ${errors.length} issue${errors.length === 1 ? '' : 's'}:`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Asset/link validation passed: ${new Set(assetReferences.map((reference) => reference.value)).size} assets, ` +
    `${new Set(linkReferences.map((reference) => reference.value)).size} internal links, ` +
    `${routePaths.size} routes.`,
);
