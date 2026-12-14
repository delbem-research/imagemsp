import { jestUnitConfig } from '@ttoss/config';

const config = jestUnitConfig({
  coverageThreshold: {
    global: {
      branches: 71,
      functions: 88,
      lines: 88,
      statements: 88,
    },
  },
});

export default {
  ...config,
  moduleNameMapper: {
    ...config.moduleNameMapper,
    '^@/(.*)$': '<rootDir>/../../src/$1',
  },
};
