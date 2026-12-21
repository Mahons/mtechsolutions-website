// Fails the production build while any draft placeholder ([CONFIRM: ...]) remains in the site source.
// Use `npm run build:draft` to build a preview that shows the placeholders as visible markers.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SKIP = new Set(['node_modules', '.next', 'out', '_components/ui/Rich.tsx']);
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(join(ROOT, 'app'), full);
    if (SKIP.has(name) || SKIP.has(rel)) continue;
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(tsx?|mdx?)$/.test(name)) {
      readFileSync(full, 'utf8').split('\n').forEach((line, i) => {
        // Comments that explain the convention are not placeholders.
        if (/^\s*(\/\/|\/\*|\*|\{\/\*)/.test(line)) return;
        for (const m of line.matchAll(/\[CONFIRM: [^\]]+\]/g)) hits.push(`${relative(ROOT, full)}:${i + 1}  ${m[0]}`);
      });
    }
  }
}

walk(join(ROOT, 'app'));

if (hits.length) {
  console.error(`\n✖ ${hits.length} unconfirmed placeholder(s) found. The site cannot be published until each is confirmed or removed:\n`);
  for (const h of hits) console.error('  ' + h);
  console.error('\nTo build a draft preview anyway, run: npm run build:draft\n');
  process.exit(1);
}
console.log('✔ No draft placeholders found.');
