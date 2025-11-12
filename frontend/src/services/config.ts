export const API_CONFIG = {
    BASE_URL: (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000',
    TIMEOUT: Number.parseInt((import.meta as any).env.VITE_API_TIMEOUT || '10000', 10),
    ENDPOINTS: {
        TODOS: '/tasks',
    },
} as const;