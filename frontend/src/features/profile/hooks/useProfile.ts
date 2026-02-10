import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../services/profileService';
import { UpdateProfileRequest, UpdateFreelancerProfileRequest } from '@/shared/types/api.types';
import toast from 'react-hot-toast';
import { QUERY_KEYS } from '@/shared/utils/constants';

import { useAuth } from '@/features/auth/hooks/useAuth';

/**
 * Hook para obtener el perfil del usuario actual
 */
export function useProfile() {
    const { user } = useAuth();

    return useQuery({
        queryKey: [...QUERY_KEYS.USERS.PROFILE, user?.userId],
        queryFn: () => {
            if (!user?.userId) throw new Error('Usuario no autenticado');
            return profileService.getProfile(user.userId);
        },
        enabled: !!user?.userId,
        staleTime: 5 * 60 * 1000,
    });
}

/**
 * Hook para actualizar el perfil básico
 */
export function useUpdateProfile() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (data: UpdateProfileRequest) => {
            if (!user?.userId) throw new Error('Usuario no autenticado');
            return profileService.updateProfile(user.userId, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.PROFILE });
            toast.success('Perfil actualizado correctamente');
        },
        onError: (error: any) => {
            const message = error?.message || 'Error al actualizar perfil';
            toast.error(message);
        },
    });
}

/**
 * Hook para actualizar el perfil de freelancer
 */
export function useUpdateFreelancerProfile() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (data: UpdateFreelancerProfileRequest) => {
            if (!user?.userId) throw new Error('Usuario no autenticado');
            return profileService.updateFreelancerProfile(user.userId, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.PROFILE });
            toast.success('Perfil de freelancer actualizado');
        },
        onError: (error: any) => {
            const message = error?.message || 'Error al actualizar perfil de freelancer';
            toast.error(message);
        },
    });
}

/**
 * Hook para subir foto de perfil
 */
export function useUploadProfilePicture() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (file: File) => {
            if (!user?.userId) throw new Error('Usuario no autenticado');
            return profileService.uploadProfilePicture(user.userId, file);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.PROFILE });
            toast.success('Foto de perfil actualizada');
        },
        onError: (error: any) => {
            const message = error?.message || 'Error al subir foto';
            toast.error(message);
        },
    });
}

/**
 * Hook para cambiar contraseña
 */
export function useChangePassword() {
    const { user } = useAuth();

    return useMutation({
        mutationFn: (data: { currentPassword: string; newPassword: string; confirmNewPassword: string }) => {
            if (!user?.userId) throw new Error('Usuario no autenticado');
            return profileService.changePassword(user.userId, data);
        },
        onSuccess: () => {
            toast.success('Contraseña cambiada correctamente');
        },
        onError: (error: any) => {
            const message = error?.message || 'Error al cambiar contraseña';
            toast.error(message);
        },
    });
}
