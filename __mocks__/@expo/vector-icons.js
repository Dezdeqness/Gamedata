// eslint-disable-next-line @typescript-eslint/no-require-imports,no-undef
const React = require('react');
// eslint-disable-next-line @typescript-eslint/no-require-imports,no-undef
const { Text } = require('react-native');

function createIconSet(displayName) {
  const Icon = (props) => React.createElement(Text, props, null);
  Icon.displayName = displayName;
  return Icon;
}

// eslint-disable-next-line no-undef
module.exports = new Proxy(
  {},
  {
    get: (target, prop) => {
      if (prop === '__esModule') return true;
      if (!(prop in target)) {
        target[prop] = createIconSet(String(prop));
      }
      return target[prop];
    },
  },
);
