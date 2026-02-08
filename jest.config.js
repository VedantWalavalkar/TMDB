/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',

  transform: {
    '^.+\\.(ts|tsx)$': 'babel-jest',
  },

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },

  testMatch: ['**/tests/**/*.test.ts'],

  moduleFileExtensions: ['ts', 'tsx', 'js'],
};
