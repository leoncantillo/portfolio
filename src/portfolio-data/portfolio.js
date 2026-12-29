// Pure data logic: no JSX and no import.meta, so Node can import it too.

const ABSOLUTE_SRC = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;

export function resolveMediaSrc(src, baseUrl) {
  return ABSOLUTE_SRC.test(src) ? src : `${baseUrl}${src}`;
}

export function resolveProjectMedia(projects, baseUrl) {
  const resolve = (media) => ({ ...media, src: resolveMediaSrc(media.src, baseUrl) });

  return projects.map((project) => ({
    ...project,
    featured: resolve(project.featured),
    gallery: project.gallery.map(resolve),
  }));
}

const isObject = (value) => value !== null && typeof value === 'object';
const isString = (value) => typeof value === 'string';
const isListOfObjects = (value) => Array.isArray(value) && value.every(isObject);

function isProject(project) {
  return (
    isObject(project) &&
    ['slug', 'title', 'completed_at'].every((key) => isString(project[key])) &&
    isString(project.featured?.src) &&
    ['tech', 'links'].every((key) => isListOfObjects(project[key])) &&
    isListOfObjects(project.gallery) &&
    project.gallery.every((media) => isString(media.src)) &&
    ['challenges', 'learnings'].every((key) => Array.isArray(project[key]))
  );
}

function isSkillGroup(group) {
  return (
    isObject(group) &&
    isString(group.title) &&
    isString(group.modifier) &&
    isListOfObjects(group.skills)
  );
}

function parseList(body, key, isValid) {
  const list = body?.[key];

  if (!Array.isArray(list) || list.length === 0 || !list.every(isValid)) {
    throw new Error(`Invalid or empty "${key}" response`);
  }

  return list;
}

export const parseProjects = (body) => parseList(body, 'projects', isProject);

export const parseSkills = (body) => parseList(body, 'skills', isSkillGroup);

const monthFormat = new Intl.DateTimeFormat('es-CO', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2025-08" -> "agosto de 2025". Unparseable values are returned as they are. */
export function formatCompletionDate(month) {
  if (!/^\d{4}-(0[1-9]|1[0-2])/.test(month)) return month;

  return monthFormat.format(new Date(`${month.slice(0, 7)}-01T00:00:00Z`));
}
