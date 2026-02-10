import { Navigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { UserRole } from '@/shared/types/api.types';
import { APP_ROUTES } from '@/shared/utils/constants';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: UserRole[];
    requireAuth?: boolean;
}

export function ProtectedRoute({
    children,
    allowedRoles,
    requireAuth = true,
}: ProtectedRouteProps) {
    const { isAuthenticated, user } = useAuth();

    // Si requiere autenticación y no está autenticado
    if (requireAuth && !isAuthenticated) {
        return <Navigate to={APP_ROUTES.LOGIN} replace />;
    }

    // Si hay roles permitidos y el usuario no tiene el rol correcto
    if (allowedRoles && allowedRoles.length > 0) {
        if (!user || !allowedRoles.includes(user.userType)) {
            return <Navigate to={APP_ROUTES.UNAUTHORIZED} replace />;
        }
    }

    return <>{children}</>;
}

export function PublicRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, user } = useAuth();

    if (isAuthenticated && user) {
        // Redirigir al dashboard según rol
        if (user.userType === 'Cliente') {
            return <Navigate to={APP_ROUTES.CLIENT.DASHBOARD} replace />;
        } else if (user.userType === 'Freelancer') {
            return <Navigate to={APP_ROUTES.FREELANCER.DASHBOARD} replace />;
        } else if (user.userType === 'Administrador') {
            return <Navigate to={APP_ROUTES.ADMIN.DASHBOARD} replace />;
        }
    }

    return <>{children}</>;
}
