import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { env } from '../../config/env';
import { STORAGE_KEYS } from '../../utils/constants';
import { ApiResponse, ApiError } from '../../types/api.types';
import toast from 'react-hot-toast';

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: env.API_BASE_URL,
            timeout: 30000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors(): void {
        // Request Interceptor
        this.client.interceptors.request.use(
            (config) => {
                // Inyectar JWT si existe
                const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
                if (token && config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                // Log en desarrollo
                if (env.isDevelopment) {
                    console.log(`🚀 [API Request] ${config.method?.toUpperCase()} ${config.url}`, {
                        data: config.data,
                        params: config.params,
                    });
                }

                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response Interceptor
        this.client.interceptors.response.use(
            (response: AxiosResponse) => {
                if (env.isDevelopment) {
                    console.log(`✅ [API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
                        status: response.status,
                        data: response.data,
                    });
                }
                return response;
            },
            (error: AxiosError<any>) => {
                const status = error.response?.status;
                const data = error.response?.data;

                if (env.isDevelopment) {
                    console.error('❌ [API Response Error]', {
                        url: error.config?.url,
                        status,
                        data,
                    });
                }

                // Manejo de errores globales
                switch (status) {
                    case 401:
                        // Token expirado o inválido
                        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
                        localStorage.removeItem(STORAGE_KEYS.USER_DATA);

                        if (!window.location.pathname.includes('/login')) {
                            toast.error('Sesión expirada. Por favor, inicia sesión nuevamente.');
                            window.location.href = '/login';
                        }
                        break;

                    case 403:
                        toast.error('No tienes permisos para realizar esta acción.');
                        break;

                    case 404:
                        // No siempre es un error que requiera toast, depende del contexto
                        break;

                    case 500:
                        toast.error('Error interno del servidor. Inténtalo más tarde.');
                        break;

                    default:
                        if (!error.response) {
                            toast.error('Error de conexión. Verifica tu internet.');
                        }
                        break;
                }

                // Retornar error estructurado
                const apiError: ApiError = {
                    success: false,
                    message: data?.message || error.message || 'Error inesperado',
                    errors: data?.errors,
                };

                return Promise.reject(apiError);
            }
        );
    }

    /**
     * GET Request
     */
    async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get<ApiResponse<T>>(url, config);
        // Si el backend sigue el patrón ApiResponse<T>, el dato real está en .data
        // Si no, devolvemos response.data directo. Ajustar según el backend real.
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * POST Request
     */
    async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.post<ApiResponse<T>>(url, data, config);
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * PUT Request
     */
    async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.put<ApiResponse<T>>(url, data, config);
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * DELETE Request
     */
    async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.delete<ApiResponse<T>>(url, config);
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * PATCH Request
     */
    async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.patch<ApiResponse<T>>(url, data, config);
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * Request con respuesta completa
     */
    async request<T = any>(config: AxiosRequestConfig): Promise<AxiosResponse<T>> {
        return this.client.request<T>(config);
    }

    /**
     * Upload de archivos
     */
    async upload<T = any>(
        url: string,
        formData: FormData,
        onUploadProgress?: (progressEvent: any) => void
    ): Promise<T> {
        const response = await this.client.post<ApiResponse<T>>(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress,
        });
        return (response.data.data !== undefined ? response.data.data : response.data) as T;
    }

    /**
     * Download de archivos
     */
    async download(url: string, filename: string): Promise<void> {
        const response = await this.client.get(url, {
            responseType: 'blob',
        });

        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(blobUrl);
    }
}

export const apiClient = new ApiClient();
export default apiClient;
