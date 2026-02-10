import apiClient from '@/shared/services/api/apiClient';
import {
    FullUserProfileDto,
    UpdateProfileRequest,
    UpdateFreelancerProfileRequest,
    ApiResponse,
} from '@/shared/types/api.types';

class ProfileService {
    /**
     * Obtener perfil completo por ID
     */
    async getProfile(userId: number): Promise<FullUserProfileDto> {
        return apiClient.get<FullUserProfileDto>(`/users/${userId}/profile`);
    }

    /**
     * Actualizar perfil básico del usuario
     */
    async updateProfile(userId: number, data: UpdateProfileRequest): Promise<ApiResponse> {
        return apiClient.put<ApiResponse>(`/users/${userId}/profile`, data);
    }

    /**
     * Actualizar perfil de freelancer
     */
    async updateFreelancerProfile(
        userId: number,
        data: UpdateFreelancerProfileRequest
    ): Promise<ApiResponse> {
        return apiClient.put<ApiResponse>(`/users/${userId}/profile/freelancer`, data);
    }

    /**
     * Subir foto de perfil
     */
    async uploadProfilePicture(userId: number, file: File): Promise<{ url: string }> {
        const formData = new FormData();
        formData.append('file', file);

        return apiClient.upload<{ url: string }>(
            `/users/${userId}/profile-picture`,
            formData
        );
    }

    /**
     * Cambiar contraseña
     */
    async changePassword(userId: number, data: {
        currentPassword: string;
        newPassword: string;
        confirmNewPassword: string;
    }): Promise<ApiResponse> {
        return apiClient.put<ApiResponse>(`/users/${userId}/password`, data);
    }
}

export const profileService = new ProfileService();
export default profileService;
