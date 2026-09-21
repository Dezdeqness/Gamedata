const fs = require('fs');
const path = require('path');

// eslint-disable-next-line no-undef
const uiDir = path.join(__dirname, 'packages/ui');
const uiPackages = fs
  .readdirSync(uiDir)
  .filter((name) => fs.existsSync(path.join(uiDir, name, 'src')));

module.exports = {
  preset: 'jest-expo',
  watchman: false,
  transformIgnorePatterns: [
    'node_modules/\\.pnpm/(?!(jest-)?(react-native|@react-native|expo|@expo|zustand|i18next|react-i18next))',
  ],
  moduleNameMapper: {
    [`^@gamedata/(${uiPackages.join('|')})$`]: '<rootDir>/packages/ui/$1/src',
    '^@gamedata/(.*)$': '<rootDir>/packages/$1/src',
  },
};
