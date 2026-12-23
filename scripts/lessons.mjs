import { existsSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { curriculum } from '../src/curriculum.mjs';
export const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** lessons/ altında içeriği hazır olan dersleri yükler. */
export async function loadLessons() {
  const out = [];
  for (const cur of curriculum) {
    const dir = join(ROOT, 'lessons', cur.slug);
    if (!existsSync(join(dir, 'lesson.mjs')) || !existsSync(join(dir, 'homework.mjs'))) continue;
    const l = await import(pathToFileURL(join(dir, 'lesson.mjs')).href), hw = await import(pathToFileURL(join(dir, 'homework.mjs')).href);
    out.push({ cur, ...l, hw });
  }
  return out;
}
