// Updates the npm packages table in README.md.
// Runs in GitHub Actions every day. Needs Node 20+. No dependencies.
import { readFile, writeFile } from 'node:fs/promises';

const NPM_USER = 'lumossparrow';
const README = 'README.md';
const START = '<!-- PACKAGES:START -->';
const END = '<!-- PACKAGES:END -->';

// Packages to hide (work or test packages).
const EXCLUDE = new Set([
  '@lumossparrow/nirast-theme',
  '@lumossparrow/nirast-theme-angular',
  'code128-barcode-library',
]);

// Optional: better text or a GitHub link when package.json has none.
const OVERRIDES = {
  'ng-zoneless-doctor': {
    description: 'Find what will break before you remove zone.js from your Angular app. Readiness score and a fix for each problem.',
  },
  'ngx-signal-toast': {
    repo: 'https://github.com/white-devil1/ngx-signal-toast-workspace',
    description: 'Signal-first toast notifications for Angular. Zoneless ready, SSR safe, zero dependencies.',
  },
  'transla-x': {
    description: 'Angular translation library: service, pipe and interceptor for loading translations at runtime.',
  },
};

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function yearlyDownloads(name) {
  try {
    const data = await getJson(`https://api.npmjs.org/downloads/point/last-year/${name}`);
    return data.downloads ?? 0;
  } catch {
    return 0;
  }
}

function repoUrl(pkg) {
  const raw = pkg.links?.repository;
  if (!raw) return null;
  return raw.replace(/^git\+/, '').replace(/\.git$/, '');
}

function shorten(text, max = 120) {
  const clean = (text ?? '').replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

const search = await getJson(
  `https://registry.npmjs.org/-/v1/search?text=maintainer:${NPM_USER}&size=100`,
);

const packages = await Promise.all(
  search.objects
    .map((o) => o.package)
    .filter((p) => !EXCLUDE.has(p.name))
    .map(async (p) => {
      const extra = OVERRIDES[p.name] ?? {};
      return {
        name: p.name,
        description: shorten(extra.description ?? p.description),
        npm: `https://www.npmjs.com/package/${p.name}`,
        repo: extra.repo ?? repoUrl(p),
        downloads: await yearlyDownloads(p.name),
      };
    }),
);

packages.sort((a, b) => b.downloads - a.downloads || a.name.localeCompare(b.name));

const rows = packages.map((p) => {
  const id = encodeURIComponent(p.name);
  const link = p.repo ?? p.npm;
  const badges =
    `[![version](https://img.shields.io/npm/v/${id}?color=CB3837&label=&logo=npm)](${p.npm}) ` +
    `[![downloads](https://img.shields.io/npm/dt/${id}?color=2b7489&label=downloads)](${p.npm})`;
  return `| [**${p.name}**](${link}) | ${p.description} | ${badges} |`;
});

const table = [
  '| Package | What it does | npm |',
  '|---|---|---|',
  ...rows,
  '',
  `<sub>Updated automatically from [npm](https://www.npmjs.com/~${NPM_USER}).</sub>`,
].join('\n');

const readme = await readFile(README, 'utf8');
const startAt = readme.indexOf(START);
const endAt = readme.indexOf(END);
if (startAt === -1 || endAt === -1 || endAt < startAt) {
  throw new Error(`README.md needs ${START} and ${END} markers`);
}

const next = `${readme.slice(0, startAt + START.length)}\n${table}\n${readme.slice(endAt)}`;
if (next !== readme) {
  await writeFile(README, next);
  console.log(`Updated ${packages.length} packages.`);
} else {
  console.log('No change.');
}
