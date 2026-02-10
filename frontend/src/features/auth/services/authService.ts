import apiClient from '@/shared/services/api/apiClient';
import { API_ROUTES } from '@/shared/utils/constants';
import { LoginResponse, UserDto } from '@/shared/types/api.types';

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    country: string;
    city: string;
    userType: 'Cliente' | 'Freelancer';
}

export interface RegisterResponse {
    success: boolean;
    message: string;
    userId: number;
    email: string;
    userType: string;
}

class AuthService {
    async login(credentials: LoginCredentials): Promise<LoginResponse> {
        return apiClient.post<LoginResponse>(API_ROUTES.AUTH.LOGIN, credentials);
    }

    async register(data: RegisterData): Promise<RegisterResponse> {
        return apiClient.post<RegisterResponse>(API_ROUTES.AUTH.REGISTER, data);
    }

    async getCurrentUser(): Promise<UserDto> {
        return apiClient.get<UserDto>('/users/me');
    }

    logout(): void {
        // La limpieza del estado se maneja en el store
    }
}

export const authService = new AuthService();
export default authService;
