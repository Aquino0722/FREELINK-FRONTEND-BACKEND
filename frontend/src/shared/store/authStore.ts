import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserDto, UserRole } from '../types/api.types';
import { STORAGE_KEYS } from '../utils/constants';

interface AuthState {
    user: UserDto | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

interface AuthActions {
    setAuth: (user: UserDto, token: string) => void;
    clearAuth: () => void;
    updateUser: (user: Partial<UserDto>) => void;
    setLoading: (isLoading: boolean) => void;
}

export type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
};

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            ...initialState,

            setAuth: (user, token) => {
                // Guardar token en localStorage para el interceptor de Axios
                localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);

                set({
                    user,
                    token,
                    isAuthenticated: true,
                    isLoading: false,
                });
            },

            clearAuth: () => {
                // Limpiar localStorage
                localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
                localStorage.removeItem(STORAGE_KEYS.USER_DATA);

                set(initialState);
            },

            updateUser: (updates) =>
                set((state) => ({
                    user: state.user ? { ...state.user, ...updates } : null,
                })),

            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: STORAGE_KEYS.USER_DATA,
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

// Selectors
export const selectUser = (state: AuthStore) => state.user;
export const selectToken = (state: AuthStore) => state.token;
export const selectIsAuthenticated = (state: AuthStore) => state.isAuthenticated;
export const selectUserRole = (state: AuthStore): UserRole | null => state.user?.userType || null;
export const selectIsClient = (state: AuthStore) => state.user?.userType === 'Cliente';
export const selectIsFreelancer = (state: AuthStore) => state.user?.userType === 'Freelancer';
export const selectIsAdmin = (state: AuthStore) => state.user?.userType === 'Administrador';
