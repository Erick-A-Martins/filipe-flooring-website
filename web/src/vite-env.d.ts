/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    readonly VITE_AUTH_MODE?: string;
    readonly VITE_FORMSPREE_ENDPOINT: string;
    readonly VITE_DEV_ADMIN_TOKEN?: string;
    readonly VITE_COGNITO_USER_POOL_ID?: string;
    readonly VITE_COGNITO_CLIENT_ID?: string;
    readonly VITE_COGNITO_DOMAIN?: string;
}
