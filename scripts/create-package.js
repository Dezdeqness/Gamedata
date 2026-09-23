/* eslint-disable */
// Scaffolds a new workspace package: package.json, an empty src/index entry,
// a src/__tests__ folder, and the tsconfig path alias. Usage:
//   node scripts/create-package.js <path> [--tsx]
//   pnpm new:package <path> [--tsx]
//
// <path> is a kebab-case path; the LAST segment is the package name, the rest
// is the folder under packages/. Examples:
//   games              → packages/games            (@gamedata/games)
//   ui/game-card       → packages/ui/game-card     (@gamedata/game-card)
//   utils/core/secrets → packages/utils/core/secrets (@gamedata/secrets)
// --tsx makes the entry index.tsx (default index.ts).
// Jest and tsconfig pick any folder up automatically.

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;
const dim = (text) => `\x1b[2m${text}\x1b[0m`;

let target;
let tsx = false;
for (const arg of process.argv.slice(2)) {
  switch (arg) {
    case '--tsx':
      tsx = true;
      break;
    default:
      if (!arg.startsWith('--') && !target) target = arg;
  }
}

if (!target) {
  console.error(red('✗ add a package path, e.g. `pnpm new:package ui/game-card --tsx`'));
  process.exit(1);
}

const segments = target.split('/').filter(Boolean);
const name = segments[segments.length - 1];

if (!segments.every((segment) => /^[a-z][a-z0-9-]*$/.test(segment))) {
  console.error(red(`✗ invalid path "${target}" — use kebab-case segments (a-z, 0-9, dashes).`));
  process.exit(1);
}

const pkgDir = path.join(root, 'packages', ...segments);
const srcDir = path.join(pkgDir, 'src');
const testsDir = path.join(srcDir, '__tests__');
const ext = tsx ? 'tsx' : 'ts';
const relEntry = path
  .relative(root, path.join(srcDir, `index.${ext}`))
  .split(path.sep)
  .join('/');

if (fs.existsSync(pkgDir)) {
  console.error(red(`✗ ${path.relative(root, pkgDir)} already exists.`));
  process.exit(1);
}

const packageJson =
  JSON.stringify(
    {
      name: `@gamedata/${name}`,
      version: '1.0.0',
      private: true,
      main: `src/index.${ext}`,
      types: `src/index.${ext}`,
    },
    null,
    2,
  ) + '\n';

// ---- write files ----------------------------------------------------------

fs.mkdirSync(testsDir, { recursive: true });
fs.writeFileSync(path.join(pkgDir, 'package.json'), packageJson);
fs.writeFileSync(path.join(srcDir, `index.${ext}`), 'export {};\n');

const written = ['package.json', `src/index.${ext}`, 'src/__tests__/'];

// ---- wire tsconfig path ---------------------------------------------------

const tsconfigPath = path.join(root, 'tsconfig.json');
const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
tsconfig.compilerOptions.paths ??= {};
const alias = `@gamedata/${name}`;
let tsconfigTouched = false;
if (!tsconfig.compilerOptions.paths[alias]) {
  tsconfig.compilerOptions.paths[alias] = [`./${relEntry}`];
  fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2) + '\n');
  tsconfigTouched = true;
}

// ---- report ---------------------------------------------------------------

console.log(green(`✔ created @gamedata/${name}`));
written.forEach((file) => console.log(dim(`  ${path.relative(root, pkgDir)}/${file}`)));
if (tsconfigTouched) console.log(dim(`  tsconfig.json (path alias)`));
console.log(`\nNext:`);
console.log(dim('  pnpm install   # link the workspace package'));
console.log(dim('  pnpm format    # normalize tsconfig formatting'));
