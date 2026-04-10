import axios from 'axios';
import keycloak from '@/auth/keycloak';

const DEV_BYPASS = import.meta.env.VITE_AUTH_BYPASS === 'true';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  // Only send headers that the backend explicitly allows in main.py
  headers: {
    'Content-Type': 'application/json',
  },
});

// Inject auth token on every request (skip in dev bypass mode)
apiClient.interceptors.request.use(async (config) => {
  if (DEV_BYPASS) return config;
  if (keycloak.token) {
    try {
      await keycloak.updateToken(30);
    } catch {
      keycloak.login();
    }
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

// Handle 401 globally (skip redirect in dev bypass mode)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!DEV_BYPASS && error.response?.status === 401) {
      keycloak.login();
    }
    return Promise.reject(error);
  },
);

export default apiClient;
