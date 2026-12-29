const MOCKS_PATH = '<rootDir>/src/shared/config/mocks'

module.exports = {
  collectCoverageFrom: [
    '**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**'
  ],
  moduleNameMapper: {
    /**
     * Handles CSS imports without CSS modules.
     */
    '^.+\\.(css|sass|scss|less)$': `${MOCKS_PATH}/style.mock.ts`,
    /**
     * Handles image imports.
     * See `https://jestjs.io/docs/webpack#handling-static-assets`.
     */
    '^.+\\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$': `${MOCKS_PATH}/file.mock.ts`,

    /**
     * Handles CSS imports with CSS modules.
     * See `https://jestjs.io/docs/webpack#mocking-css-modules`.
     */
    '^.+\\.module\\.(css|sass|scss|less)$': 'identity-obj-proxy',

    /**
     * Handles module aliases.
     */
    '^@/(.*)$': '<rootDir>/src/$1',

    /**
     * Handles Next.js-specific imports.
     */
    '^next/font/google$': `${MOCKS_PATH}/nextFontGoogle.mock.ts`,

    '^swiper/(css|sass|scss|less)/*': `${MOCKS_PATH}/style.mock.ts`
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/'],
  transform: {
    /**
     * Uses `babel-jest` to transpile tests with the `next/babel` preset.
     * See `https://jestjs.io/docs/configuration#transform-objectstring-pathtotransformer--pathtotransformer-object`.
     */
    '^.+\\.(js|jsx|mjs|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }]
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(next-intl|use-intl|swiper|ssr-window|dom7)/)',
    '^.+\\.module\\.(css|sass|scss|less)$'
  ]
}
