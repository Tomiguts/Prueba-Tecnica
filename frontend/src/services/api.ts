import axios, { AxiosError } from 'axios';
import { API_CONFIG } from './config';

// Instancia de Axios configurada
export const api = axios.create({
baseURL: API_CONFIG.BASE_URL,
timeout: API_CONFIG.TIMEOUT,
headers: {
    'Content-Type': 'application/json',
},
});

// Interceptor de peticiones
api.interceptors.request.use(
(config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
},
(error) => {
    return Promise.reject(error);
}
);

// Interceptor de respuestas
api.interceptors.response.use(
(response) => {
    console.log(`[API] Response ${response.status}:`, response.data);
    return response;
},
(error: AxiosError) => {
    console.error('[API] Error:', error.response?.data || error.message);
    return Promise.reject(error);
}
);

export default api;