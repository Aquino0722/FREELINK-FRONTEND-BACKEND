import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/shared/store/authStore';
import { authService, LoginCredentials, RegisterData, RegisterResponse } from '../services/authService';
import { LoginResponse } from '@/shared/types/api.types';
import { APP_ROUTES } from '@/shared/utils/constants';

/**
 * Hook para login
 */
export function useLogin(): UseMutationResult<LoginResponse, Error, LoginCredentials> {
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
        onSuccess: (data) => {
            if (data.success && data.token && data.user) {
                setAuth(data.user, data.token);
                toast.success(data.message || 'Inicio de sesión exitoso');

                // Redirigir según rol
                if (data.user.userType === 'Cliente') {
                    navigate(APP_ROUTES.CLIENT.DASHBOARD);
                } else if (data.user.userType === 'Freelancer') {
                    navigate(APP_ROUTES.FREELANCER.DASHBOARD);
                } else if (data.user.userType === 'Administrador') {
                    navigate(APP_ROUTES.ADMIN.DASHBOARD);
                } else {
                    navigate(APP_ROUTES.HOME);
                }
            }
        },
        onError: (error: any) => {
            toast.error(error.message || 'Error al iniciar sesión');
        },
    });
}

/**
 * Hook para register
 */
export function useRegister(): UseMutationResult<RegisterResponse, Error, RegisterData> {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (data: RegisterData) => authService.register(data),
        onSuccess: (data) => {
            if (data.success) {
                toast.success(data.message || 'Registro exitoso. Por favor inicia sesión.');
                navigate(APP_ROUTES.LOGIN);
            }
        },
        onError: (error: any) => {
            toast.error(error.message || 'Error al registrarse');
        },
    });
}

/**
 * Hook para logout
 */
export function useLogout() {
    const navigate = useNavigate();
    const clearAuth = useAuthStore((state) => state.clearAuth);

    const logout = () => {
        clearAuth();
        authService.logout();
        toast.success('Sesión cerrada correctamente');
        navigate(APP_ROUTES.LOGIN);
    };

    return { logout };
}

/**
 * Hook para acceder a la información de autenticación
 */
export function useAuth() {
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const token = useAuthStore((state) => state.token);

    return {
        user,
        isAuthenticated,
        token,
        isClient: user?.userType === 'Cliente',
        isFreelancer: user?.userType === 'Freelancer',
        isAdmin: user?.userType === 'Administrador',
    };
}
