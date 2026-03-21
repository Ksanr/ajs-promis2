module.exports = {
  transform: {
    '^.+\\.js$': [
      'babel-jest',
      {
        presets: [
          [
            '@babel/preset-env',
            {
              targets: { node: 'current' },
              modules: 'commonjs',
            },
          ],
        ],
      },
    ],
  },
  coveragePathIgnorePatterns: [
    '<rootDir>/src/js/reader.js',
    '<rootDir>/src/js/parser.js',
  ],
};