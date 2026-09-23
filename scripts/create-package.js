/* eslint-disable */
// Scaffolds a new workspace package: package.json, an empty src/index entry,
// a src/__tests__ folder, and the tsconfig path alias. Usage:
//   node scripts/create-package.js <name> [--ui]
//   pnpm new:package <name> [--ui]
//
// <name> is kebab-case (e.g. game-card). Without --ui the package goes under
// packages/<name> (index.ts); with --ui under packages/ui/<name> (index.tsx).
// The Jest moduleNameMapper needs no edit (ui packages are auto-discovered,
// other packages match the generic @gamedata/* → packages/*/src rule).

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;
const dim = (text) => `\x1b[2m${text}\x1b[0m`;

const args = process.argv.slice(2);
const isUi = args.includes('--ui');
const name = args.find((arg) => !arg.startsWith('--'));

if (!name) {
  console.error(red('✗ add a package name, e.g. `pnpm new:package game-card --ui`'));
  process.exit(1);
}
if (!/^[a-z][a-z0-9-]*$/.test(name)) {
  console.error(red(`✗ invalid name "${name}" — use kebab-case (a-z, 0-9, dashes).`));
  process.exit(1);
}

const pkgDir = isUi ? path.join(root, 'packages/ui', name) : path.join(root, 'packages', name);
const srcDir = path.join(pkgDir, 'src');
const testsDir = path.join(srcDir, '__tests__');
const ext = isUi ? 'tsx' : 'ts';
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
