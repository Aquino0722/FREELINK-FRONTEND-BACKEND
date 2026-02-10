/// <reference types="vite/client" />

/**
 * Extend ImportMeta interface to include Vite's env property
 * This provides type-safe access to environment variables
 */
interface ImportMetaEnv {
    readonly VITE_API_BASE_URL: string;
    readonly VITE_APP_ENV: string;
    readonly VITE_ENABLE_MOCKS: string;
    // Add more env variables as needed
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
