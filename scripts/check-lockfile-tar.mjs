// Guards against CVE-2026-140238 (node-tar path traversal, fixed in tar 8.0.0):
// fails if package-lock.json resolves any copy of `tar` below 8.0.0.
import { readFileSync } from 'node:fs';

const lockfilePath = process.argv[2] ?? new URL('../package-lock.json', import.meta.url);
const { packages = {} } = JSON.parse(readFileSync(lockfilePath, 'utf8'));

const vulnerable = Object.entries(packages).filter(([path, pkg]) => {
  if (!/(^|\/)node_modules\/tar$/.test(path)) return false;
  return Number(pkg.version.split('.')[0]) < 8;
});

if (vulnerable.length > 0) {
  for (const [path, pkg] of vulnerable) {
    console.error(`${path}@${pkg.version} is vulnerable to CVE-2026-140238; require tar >= 8.0.0`);
  }
  process.exit(1);
}
console.log('package-lock.json: no tar < 8.0.0 (CVE-2026-140238)');
