// Usage: npm run snapshot -- <api-url>
import { writeFile } from 'node:fs/promises';
import process from 'node:process';
import { parseProjects, parseSkills } from '../src/portfolio-data/portfolio.js';

const OUTPUT = new URL('../src/portfolio-data/snapshot.json', import.meta.url);

const apiUrl = process.argv[2]?.replace(/\/+$/, '');

if (!apiUrl) {
  console.error('Usage: npm run snapshot -- <api-url>');
  process.exit(1);
}

async function get(path, parse) {
  const response = await fetch(`${apiUrl}${path}`, { signal: AbortSignal.timeout(90_000) });
  if (!response.ok) throw new Error(`GET ${path} responded ${response.status}`);
  return parse(await response.json());
}

const [projects, skills] = await Promise.all([
  get('/api/projects', parseProjects),
  get('/api/skills', parseSkills),
]);

await writeFile(OUTPUT, `${JSON.stringify({ projects, skills }, null, 2)}\n`);
console.log(`Snapshot updated: ${projects.length} projects, ${skills.length} skill groups`);
