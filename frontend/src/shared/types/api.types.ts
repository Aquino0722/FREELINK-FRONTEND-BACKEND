// Common API Response Types
export interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    data?: T;
}

export interface ApiError {
    success: false;
    message: string;
    errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
}

// User & Auth Types
export type UserRole = 'Cliente' | 'Freelancer' | 'Administrador';

export interface UserDto {
    userId: number;
    email: string;
    firstName?: string;
    lastName?: string;
    userType: UserRole;
    isActive: boolean;
    isVerified: boolean;
    createdAt: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    token: string;
    user: UserDto;
}

// User Profile Types
export interface UserProfileDto {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    country: string;
    city: string;
    address?: string;
    zipCode?: string;
    bio?: string;
    profilePictureUrl?: string;
}

export interface FreelancerProfileDto {
    title?: string;
    hourlyRate?: number;
    availabilityStatus: 'Disponible' | 'Ocupado' | 'No Disponible';
    bio?: string;
    skills: SkillDto[];
    averageRating: number;
    totalReviews: number;
    completedProjects: number;
    totalEarnings: number;
}

export interface FullUserProfileDto extends UserDto {
    profile: UserProfileDto;
    freelancerProfile?: FreelancerProfileDto;
}

export interface UpdateProfileRequest {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    country: string;
    city: string;
    address?: string;
    zipCode?: string;
    bio?: string;
}

export interface UpdateFreelancerProfileRequest {
    title?: string;
    hourlyRate?: number;
    availabilityStatus?: 'Disponible' | 'Ocupado' | 'No Disponible';
    bio?: string;
}


// Project Types
export type ProjectStatus = 'Publicado' | 'Asignado' | 'En Proceso' | 'Completado' | 'Cancelado';

export interface ProjectDto {
    projectId: number;
    title: string;
    description: string;
    budget: number;
    deadlineDate: string;
    projectStatus: string; // Using string because mapping ENUMs can be tricky if not strict
    createdAt: string;
    startDate?: string;
    completionDate?: string;
    clientId: number;
    clientName: string;
    assignedFreelancerId?: number;
    assignedFreelancerName?: string;
    requiredSkills: SkillDto[];
    applicationCount?: number;
}

export interface SkillDto {
    skillId: number;
    skillName: string;
    category?: string;
}

// Proposal Types
export type ProposalStatus = 'Enviada' | 'Aceptada' | 'Rechazada' | 'En Negociación' | 'Borrador';

export interface ProposalDto {
    proposalId: number;
    projectId: number;
    projectTitle: string;
    freelancerId: number;
    freelancerName: string;
    versionNumber: number;
    totalCost: number;
    proposalStatus: ProposalStatus;
    createdAt: string;
    updatedAt: string;
    costBreakdown: CostBreakdownItemDto[];
    timeline: TimelineMilestoneDto[];
    deliverables: DeliverableItemDto[];
}

export interface CostBreakdownItemDto {
    itemDescription: string;
    amount: number;
    itemOrder: number;
}

export interface TimelineMilestoneDto {
    milestoneName: string;
    description?: string;
    estimatedDuration: number;
    itemOrder: number;
}

export interface DeliverableItemDto {
    deliverableName: string;
    description?: string;
    itemOrder: number;
}

// Contract Types
export type ContractStatus = 'Pendiente de Firma' | 'Firmado' | 'Activo' | 'Completado';

export interface ContractDto {
    contractId: number;
    proposalId: number;
    projectId: number;
    clientId: number;
    freelancerId: number;
    totalAmount: number;
    contractStatus: ContractStatus;
    generatedAt: string;
    clientSignedAt?: string;
    freelancerSignedAt?: string;
    pdfUrl?: string;
}

// Payment Types
export type TransactionType = 'Depósito Escrow' | 'Liberación de Pago' | 'Comisión Plataforma' | 'Retiro';
export type TransactionStatus = 'Pendiente' | 'Completado' | 'Fallido';

export interface TransactionDto {
    transactionId: number;
    fromUserId?: number;
    toUserId?: number;
    projectId?: number;
    amount: number;
    transactionType: TransactionType;
    status: TransactionStatus;
    createdAt: string;
}

export interface UserBalanceDto {
    availableBalance: number;
    escrowBalance: number;
    totalEarnings: number;
    pendingWithdrawals: number;
}

// Common utility types
export type DateString = string; // ISO 8601 format
export type Currency = number;
