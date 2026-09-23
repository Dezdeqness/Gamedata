const fs = require('fs');
const path = require('path');

function findPackages(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (fs.existsSync(path.join(full, 'package.json'))) {
      found.push(full);
    } else {
      found.push(...findPackages(full));
    }
  }
  return found;
}

// eslint-disable-next-line no-undef
const packagesRoot = path.join(__dirname, 'packages');
const moduleNameMapper = {};
for (const pkgDir of findPackages(packagesRoot)) {
  const { name } = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
  if (!name) continue;
  // eslint-disable-next-line no-undef
  const rel = path.relative(__dirname, path.join(pkgDir, 'src')).split(path.sep).join('/');
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  moduleNameMapper[`^${escaped}$`] = `<rootDir>/${rel}`;
}

module.exports = {
  preset: 'jest-expo',
  watchman: false,
  transformIgnorePatterns: [
    'node_modules/\\.pnpm/(?!(jest-)?(react-native|@react-native|expo|@expo|zustand|i18next|react-i18next))',
  ],
  moduleNameMapper,
};
