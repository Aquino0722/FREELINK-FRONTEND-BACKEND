import { UserRole, ProjectStatus, ProposalStatus, ContractStatus } from '../types/api.types';

// ============================================
// ROLES
// ============================================
export const ROLES: Record<string, UserRole> = {
    CLIENT: 'Cliente',
    FREELANCER: 'Freelancer',
    ADMIN: 'Administrador',
} as const;

// ============================================
// PROJECT STATUSES
// ============================================
export const PROJECT_STATUSES: Record<string, ProjectStatus> = {
    PUBLISHED: 'Publicado',
    IN_PROGRESS: 'En Proceso',
    COMPLETED: 'Completado',
    CANCELLED: 'Cancelado',
} as const;

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
    Publicado: 'bg-blue-100 text-blue-800',
    Asignado: 'bg-purple-100 text-purple-800',
    'En Proceso': 'bg-yellow-100 text-yellow-800',
    Completado: 'bg-green-100 text-green-800',
    Cancelado: 'bg-red-100 text-red-800',
};

// ============================================
// PROPOSAL STATUSES
// ============================================
export const PROPOSAL_STATUSES: Record<string, ProposalStatus> = {
    DRAFT: 'Borrador',
    SUBMITTED: 'Enviada',
    ACCEPTED: 'Aceptada',
    REJECTED: 'Rechazada',
    NEGOTIATING: 'En Negociación',
} as const;

export const PROPOSAL_STATUS_COLORS: Record<ProposalStatus, string> = {
    Borrador: 'bg-gray-100 text-gray-800',
    Enviada: 'bg-blue-100 text-blue-800',
    Aceptada: 'bg-green-100 text-green-800',
    Rechazada: 'bg-red-100 text-red-800',
    'En Negociación': 'bg-orange-100 text-orange-800',
};

// ============================================
// CONTRACT STATUSES
// ============================================
export const CONTRACT_STATUSES: Record<string, ContractStatus> = {
    PENDING_SIGNATURE: 'Pendiente de Firma',
    SIGNED: 'Firmado',
    ACTIVE: 'Activo',
    COMPLETED: 'Completado',
} as const;

export const CONTRACT_STATUS_COLORS: Record<ContractStatus, string> = {
    'Pendiente de Firma': 'bg-yellow-100 text-yellow-800',
    Firmado: 'bg-blue-100 text-blue-800',
    Activo: 'bg-green-100 text-green-800',
    Completado: 'bg-gray-100 text-gray-800',
};

// ============================================
// API ROUTES
// ============================================
export const API_ROUTES = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
    },
    USERS: {
        BASE: '/users',
        PROFILE: (userId: number) => `/users/${userId}`,
        UPDATE: (userId: number) => `/users/${userId}`,
    },
    PROJECTS: {
        BASE: '/projects',
        BY_ID: (id: number) => `/projects/${id}`,
        SEARCH: '/projects/search',
        MY_PROJECTS: '/projects/my-projects',
        CLIENT_DASHBOARD: (id: number) => `/projects/${id}/client-dashboard`,
    },
    PROPOSALS: {
        BASE: '/proposals',
        BY_ID: (id: number) => `/proposals/${id}`,
        FOR_PROJECT: (projectId: number) => `/proposals/project/${projectId}`,
        ACCEPT: (id: number) => `/proposals/${id}/accept`,
        REJECT: (id: number) => `/proposals/${id}/reject`,
    },
    CONTRACTS: {
        BASE: '/contracts',
        BY_ID: (id: number) => `/contracts/${id}`,
        SIGN: (id: number) => `/contracts/${id}/sign`,
        DOWNLOAD: (id: number) => `/contracts/${id}/download-pdf`,
    },
    PAYMENTS: {
        DEPOSIT: '/payments/deposit-escrow',
        RELEASE: (projectId: number) => `/payments/release-payment/${projectId}`,
        TRANSACTIONS: '/payments/transactions',
        BALANCE: '/payments/balance',
        WITHDRAW: '/payments/request-withdrawal',
    },
    DELIVERABLES: {
        BASE: '/deliverables',
        UPLOAD: '/deliverables/upload',
        SUBMIT: (id: number) => `/deliverables/${id}/submit`,
        APPROVE: (id: number) => `/deliverables/${id}/approve`,
        REJECT: (id: number) => `/deliverables/${id}/reject`,
    },
} as const;

// ============================================
// APP ROUTES (Frontend)
// ============================================
export const APP_ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',

    // Client Routes
    CLIENT: {
        DASHBOARD: '/client/dashboard',
        PROJECTS: '/client/projects',
        CREATE_PROJECT: '/client/projects/new',
        PROJECT_DETAIL: (id: number) => `/client/projects/${id}`,
        PROPOSALS: (projectId: number) => `/client/projects/${projectId}/proposals`,
    },

    // Freelancer Routes
    FREELANCER: {
        DASHBOARD: '/freelancer/dashboard',
        BROWSE_PROJECTS: '/freelancer/projects',
        PROJECT_DETAIL: (id: number) => `/freelancer/projects/${id}`,
        MY_PROPOSALS: '/freelancer/proposals',
        CREATE_PROPOSAL: (projectId: number) => `/freelancer/projects/${projectId}/proposal`,
    },

    // Shared Routes
    CONTRACTS: '/contracts',
    CONTRACT_DETAIL: (id: number) => `/contracts/${id}`,
    PAYMENTS: '/payments',
    PROFILE: '/profile',

    // Admin Routes
    ADMIN: {
        DASHBOARD: '/admin/dashboard',
        USERS: '/admin/users',
        PROJECTS: '/admin/projects',
    },

    // Error pages
    NOT_FOUND: '/404',
    UNAUTHORIZED: '/403',
} as const;

// ============================================
// VALIDATION PATTERNS
// ============================================
export const VALIDATION = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PASSWORD_MIN_LENGTH: 6,
    PHONE_REGEX: /^\+?[1-9]\d{1,14}$/,
} as const;

// ============================================
// FILE UPLOAD
// ============================================
export const FILE_UPLOAD = {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ACCEPTED_TYPES: {
        DOCUMENTS: ['.pdf', '.doc', '.docx', '.txt'],
        IMAGES: ['.jpg', '.jpeg', '.png', '.gif'],
        ALL: ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png', '.gif', '.zip'],
    },
} as const;

// ============================================
// STORAGE KEYS
// ============================================
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'freelink_auth_token',
    USER_DATA: 'freelink_user_data',
    THEME: 'freelink_theme',
} as const;

// ============================================
// QUERY KEYS (React Query)
// ============================================
export const QUERY_KEYS = {
    AUTH: {
        CURRENT_USER: ['auth', 'currentUser'] as const,
    },
    USERS: {
        BY_ID: (id: number) => ['users', id] as const,
        PROFILE: ['users', 'profile'] as const,
    },
    PROJECTS: {
        ALL: ['projects'] as const,
        BY_ID: (id: number) => ['projects', id] as const,
        SEARCH: (filters: unknown) => ['projects', 'search', filters] as const,
        MY_PROJECTS: ['projects', 'my'] as const,
        DASHBOARD: (id: number) => ['projects', id, 'dashboard'] as const,
    },
    PROPOSALS: {
        ALL: ['proposals'] as const,
        BY_ID: (id: number) => ['proposals', id] as const,
        FOR_PROJECT: (projectId: number) => ['proposals', 'project', projectId] as const,
        MY_PROPOSALS: ['proposals', 'my'] as const,
    },
    CONTRACTS: {
        ALL: ['contracts'] as const,
        BY_ID: (id: number) => ['contracts', id] as const,
    },
    PAYMENTS: {
        TRANSACTIONS: ['payments', 'transactions'] as const,
        BALANCE: ['payments', 'balance'] as const,
    },
} as const;
