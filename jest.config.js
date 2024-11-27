/** @type {import('jest').Config} */
const config = {
    moduleNameMapper: {
        // Your aliases
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@components/(.*)$': '<rootDir>/src/components/$1',
        '^@utils/(.*)$': '<rootDir>/src/utils/$1',
        '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
        '^@assets/(.*)$': '<rootDir>/src/assets/$1',

        // CSS modules mock
        '^.+\\.module\\.css$': 'identity-obj-proxy',
        '^.+\\.svg$': 'identity-obj-proxy',
    },
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};

export default config;
