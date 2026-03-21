module.exports = {
  transform: {
    '^.+\\.js$': 'babel-jest',
  },
  coveragePathIgnorePatterns: [
    '<rootDir>/src/js/reader.js',
    '<rootDir>/src/js/parser.js',
  ],
};