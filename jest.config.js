export const moduleNameMapper = {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@assets/(.*)$': '<rootDir>/src/assets/$1',
    '^.+\\.module\\.css$': 'identity-obj-proxy',
    '^.+\\.svg$': 'identity-obj-proxy',
};

export const testEnvironment = 'jsdom';

export const setupFilesAfterEnv = ["<rootDir>/jest.setup.js"];
