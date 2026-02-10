/**
 * Environment variables configuration
 * Type-safe access to Vite env vars
 */

interface EnvironmentVariables {
    API_BASE_URL: string;
    APP_ENV: string;
    ENABLE_MOCKS: boolean;
    isDevelopment: boolean;
    isProduction: boolean;
}

function getEnvVar(key: string, defaultValue?: string): string {
    const value = import.meta.env[key];
    if (value === undefined && defaultValue === undefined) {
        throw new Error(`Environment variable ${key} is not defined`);
    }
    return value || defaultValue || '';
}

export const env: EnvironmentVariables = {
    API_BASE_URL: getEnvVar('VITE_API_BASE_URL', 'http://localhost:5021/api'),
    APP_ENV: getEnvVar('VITE_APP_ENV', 'development'),
    ENABLE_MOCKS: getEnvVar('VITE_ENABLE_MOCKS', 'false') === 'true',
    isDevelopment: getEnvVar('VITE_APP_ENV', 'development') === 'development',
    isProduction: getEnvVar('VITE_APP_ENV', 'development') === 'production',
};
