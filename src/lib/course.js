// The active course, loaded at startup from public/courses/<file>.json.
// Exported as live bindings: modules that import them see the loaded values.

export let COURSE = null;
export let COURSE_ID = null;
export let QUESTIONS = [];
export let BY_ID = {};
export let MODULES = [];
export let MODULE_NAMES = {};
export let CLUSTERS = {};
export let LEGACY_IDS = {};

const base = () => import.meta.env.BASE_URL || "/";
const COURSE_KEY = "bacoach.course";

export async function listCourses() {
  const r = await fetch(`${base()}courses/index.json`, { cache: "no-cache" });
  if (!r.ok) throw new Error(`courses/index.json: HTTP ${r.status}`);
  return r.json();
}

export function preferredCourse(courses) {
  let id = null;
  try { id = localStorage.getItem(COURSE_KEY); } catch { /* private mode */ }
  return courses.find((c) => c.id === id) ?? courses[0];
}

export function rememberCourse(id) {
  try { localStorage.setItem(COURSE_KEY, id); } catch { /* ignore */ }
}

export async function loadCourse(entry) {
  const r = await fetch(`${base()}courses/${entry.file}`, { cache: "no-cache" });
  if (!r.ok) throw new Error(`courses/${entry.file}: HTTP ${r.status}`);
  const data = await r.json();
  COURSE = data;
  COURSE_ID = data.id;
  QUESTIONS = data.questions;
  BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
  MODULES = data.modules;
  MODULE_NAMES = data.module_names;
  CLUSTERS = data.clusters ?? {};
  // Old authoring ids (W04) and renamed semantic ids (questions moved out of the Wooclap set) → current id.
  LEGACY_IDS = { ...(data.legacy_ids ?? {}), ...(data.renamed_ids ?? {}) };
  return data;
}
