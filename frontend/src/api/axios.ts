import axios from 'axios';

// Базова адреса ТІЛЬКИ до порту. 
// Ніяких /api тут не пишемо, бо у тебе на бекенді не всі роути мають цей префікс.
// Читаємо адресу з .env файлу, а якщо її немає - ставимо localhost
const API_URL: string = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Перед кожним запитом додаємо токен, якщо він є
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Якщо токен прострочений (статус 401) — оновлюємо його
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;

        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;

            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(error);
            }

            try {
                // Звертаємося рівно за тією адресою, яку зібрав Express: /users/refresh
                const { data } = await axios.post(`${API_URL}/users/refresh`, {
                    refreshToken,
                });

                localStorage.setItem('accessToken', data.data.accessToken);
                original.headers.Authorization = `Bearer ${data.data.accessToken}`;
                return api(original);
            } catch {
                localStorage.clear();
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;