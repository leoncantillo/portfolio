import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  formatCompletionDate,
  parseProjects,
  parseSkills,
  resolveMediaSrc,
  resolveProjectMedia,
} from '../src/portfolio-data/portfolio.js';

const snapshot = JSON.parse(
  readFileSync(new URL('../src/portfolio-data/snapshot.json', import.meta.url)),
);
const [project] = snapshot.projects;

test('resolves relative media against the base URL', () => {
  assert.equal(
    resolveMediaSrc('projects/sgpm/cover.png', '/portfolio/'),
    '/portfolio/projects/sgpm/cover.png',
  );
});

test('leaves absolute media untouched', () => {
  for (const src of ['https://a.test/x.png', 'http://a.test/x.png', '//a.test/x.png', 'data:image/png;base64,AA']) {
    assert.equal(resolveMediaSrc(src, '/portfolio/'), src);
  }
});

test('resolves featured and gallery media of every project', () => {
  const [resolved] = resolveProjectMedia([project], '/base/');
  assert.equal(resolved.featured.src, `/base/${project.featured.src}`);
  assert.deepEqual(
    resolved.gallery.map((media) => media.src),
    project.gallery.map((media) => `/base/${media.src}`),
  );
});

test('every media file in the snapshot exists in public/', () => {
  for (const { featured, gallery } of snapshot.projects) {
    for (const { src } of [featured, ...gallery]) {
      assert.ok(readFileSync(new URL(`../public/${src}`, import.meta.url)).length > 0, src);
    }
  }
});

test('accepts valid responses', () => {
  assert.equal(parseProjects({ projects: snapshot.projects }).length, snapshot.projects.length);
  assert.equal(parseSkills({ skills: snapshot.skills }).length, snapshot.skills.length);
});

test('rejects empty responses', () => {
  assert.throws(() => parseProjects({ projects: [] }));
  assert.throws(() => parseSkills({ skills: [] }));
});

test('rejects malformed responses', () => {
  const badProjects = [
    null,
    {},
    { projects: 'x' },
    { projects: [null] },
    { projects: [{ ...project, slug: 1 }] },
    { projects: [{ ...project, completed_at: undefined }] },
    { projects: [{ ...project, featured: null }] },
    { projects: [{ ...project, tech: null }] },
    { projects: [{ ...project, tech: [null] }] },
    { projects: [{ ...project, gallery: [{}] }] },
    { projects: [{ ...project, learnings: undefined }] },
  ];
  for (const body of badProjects) {
    assert.throws(() => parseProjects(body), JSON.stringify(body)?.slice(0, 80));
  }

  const [group] = snapshot.skills;
  for (const body of [null, { skills: [null] }, { skills: [{ ...group, skills: null }] }, { skills: [{ ...group, title: 3 }] }]) {
    assert.throws(() => parseSkills(body));
  }
});

test('formats the completion month without time zone drift', () => {
  assert.equal(formatCompletionDate('2025-08'), 'agosto de 2025');
  assert.equal(formatCompletionDate('2024-01'), 'enero de 2024');
});

test('returns an unparseable date as it is instead of throwing', () => {
  assert.equal(formatCompletionDate('foo'), 'foo');
  assert.equal(formatCompletionDate('2025-13'), '2025-13');
});
