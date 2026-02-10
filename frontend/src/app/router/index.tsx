import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from './ProtectedRoute';
import { ROLES } from '@/shared/utils/constants';

// Layouts
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';

// Auth Pages
import { LoginForm } from '@/features/auth/components/LoginForm';
import { RegisterForm } from '@/features/auth/components/RegisterForm';

// Client Pages
// import { ClientDashboard } from '@/features/client/pages/ClientDashboard';
// import { ProjectList } from '@/features/projects/pages/ProjectList';

// Freelancer Pages  
// import { FreelancerDashboard } from '@/features/freelancer/pages/FreelancerDashboard';

// Placeholder Components
const HomePage = () => <div className="p-8"><h1 className="text-3xl font-bold">Bienvenido a FreeLink</h1><p className="mt-4 text-muted-foreground">El marketplace para conectar clientes y freelancers profesionales</p></div>;
const AdminDashboard = () => <div className="p-8"><h2 className="text-2xl font-bold">Dashboard de Administrador</h2></div>;
const NotFoundPage = () => <div className="flex min-h-screen items-center justify-center"><div className="text-center"><h1 className="text-4xl font-bold">404</h1><p className="mt-2 text-muted-foreground">Página no encontrada</p></div></div>;
const UnauthorizedPage = () => <div className="flex min-h-screen items-center justify-center"><div className="text-center"><h1 className="text-4xl font-bold">403</h1><p className="mt-2 text-muted-foreground">No tienes permisos para acceder a esta página</p></div></div>;

// Profile Page
import ProfilePage from '@/features/profile/pages/ProfilePage';

// Client Pages
import ClientDashboard from '@/features/client/pages/ClientDashboard';
import ClientProjectsPage from '@/features/projects/pages/ClientProjectsPage';
import CreateProjectPage from '@/features/projects/pages/CreateProjectPage';

// Freelancer Pages  
import FreelancerDashboard from '@/features/freelancer/pages/FreelancerDashboard';
import BrowseProjectsPage from '@/features/projects/pages/BrowseProjectsPage';
import ProjectDetailPage from '@/features/projects/pages/ProjectDetailPage';

// Proposals & Payments
import ProposalsPage from '@/features/proposals/pages/ProposalsPage';
import ProjectProposalsPage from '@/features/proposals/pages/ProjectProposalsPage';
import PaymentsPage from '@/features/payments/pages/PaymentsPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
        ],
    },

    // Auth Routes
    {
        path: '/login',
        element: (
            <PublicRoute>
                <AuthLayout />
            </PublicRoute>
        ),
        children: [
            {
                index: true,
                element: <LoginForm />,
            },
        ],
    },

    {
        path: '/register',
        element: (
            <PublicRoute>
                <AuthLayout />
            </PublicRoute>
        ),
        children: [
            {
                index: true,
                element: <RegisterForm />,
            },
        ],
    },

    // Client Routes
    {
        path: '/client',
        element: (
            <ProtectedRoute allowedRoles={[ROLES.CLIENT]}>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: 'dashboard',
                element: <ClientDashboard />,
            },
            {
                path: 'projects',
                children: [
                    {
                        index: true,
                        element: <ClientProjectsPage />,
                    },
                    {
                        path: 'new',
                        element: <CreateProjectPage />,
                    },
                    {
                        path: ':id',
                        element: <ProjectDetailPage />,
                    },
                    {
                        path: ':id/proposals',
                        element: <ProjectProposalsPage />,
                    },
                ]
            },
        ],
    },

    // Freelancer Routes
    {
        path: '/freelancer',
        element: (
            <ProtectedRoute allowedRoles={[ROLES.FREELANCER]}>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: 'dashboard',
                element: <FreelancerDashboard />,
            },
            {
                path: 'projects',
                element: <BrowseProjectsPage />,
            },
            {
                path: 'proposals',
                element: <ProposalsPage />,
            },
        ],
    },

    // Shared Dashboard Routes (Accessible to both)
    {
        path: '/',
        element: (
            <ProtectedRoute allowedRoles={[ROLES.CLIENT, ROLES.FREELANCER]}>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: 'profile',
                element: <ProfilePage />,
            },
            {
                path: 'payments',
                element: <PaymentsPage />,
            },
        ],
    },

    // Admin Routes
    {
        path: '/admin',
        element: (
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: 'dashboard',
                element: <AdminDashboard />,
            },
        ],
    },

    // Error Pages
    {
        path: '/403',
        element: <UnauthorizedPage />,
    },
    {
        path: '*',
        element: <NotFoundPage />,
    },
]);
