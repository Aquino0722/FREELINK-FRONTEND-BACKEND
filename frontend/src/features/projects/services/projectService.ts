import apiClient from '@/shared/services/api/apiClient';
import {
    ProjectDto,
    PaginatedResponse,
    ApiResponse,
} from '@/shared/types/api.types';

export interface CreateProjectRequest {
    title: string;
    description: string;
    budget: number;
    deadlineDate: string;
    requiredSkillIds: number[];
}

export interface UpdateProjectRequest extends Partial<CreateProjectRequest> {
    projectStatus?: string;
}

export interface ProjectFilters {
    status?: string;
    search?: string;
    pageNumber?: number;
    pageSize?: number;
}

/**
 * Interface para normalizar las respuestas del backend que usan "projects" en lugar de "data"
 */
interface BackendProjectListResponse {
    success: boolean;
    message: string;
    projects: ProjectDto[];
}

class ProjectService {
    /**
     * Normaliza un proyecto para asegurar que tenga los campos mínimos necesarios
     * y evitar crashes en el frontend por fechas inválidas o nulas.
     */
    private normalizeProject(project: ProjectDto): ProjectDto {
        return {
            ...project,
            // Si el backend no envía createdAt (común en listas reducidas), 
            // usamos la fecha actual como fallback seguro o una fecha base.
            createdAt: project.createdAt || new Date().toISOString(),
            deadlineDate: project.deadlineDate || new Date().toISOString(),
            applicationCount: project.applicationCount || 0,
            requiredSkills: project.requiredSkills || [],
        };
    }

    /**
     * Obtener proyectos del cliente actual
     */
    async getMyProjects(filters?: ProjectFilters): Promise<PaginatedResponse<ProjectDto>> {
        console.log('🔍 [ProjectService] Fetching My Projects', filters);
        const params = new URLSearchParams();
        if (filters?.status) params.append('status', filters.status);
        if (filters?.search) params.append('search', filters.search);

        const query = params.toString();
        const response = await apiClient.get<BackendProjectListResponse>(
            `/projects/my-projects${query ? `?${query}` : ''}`
        );

        const normalizedProjects = (response.projects || []).map(p => this.normalizeProject(p));

        return {
            success: response.success,
            data: normalizedProjects,
            totalCount: normalizedProjects.length,
            pageNumber: filters?.pageNumber || 1,
            pageSize: filters?.pageSize || 10,
            totalPages: 1
        };
    }

    /**
     * Obtener proyecto por ID
     */
    async getProjectById(projectId: number): Promise<ProjectDto> {
        const response = await apiClient.get<ProjectDto>(`/projects/${projectId}`);
        return this.normalizeProject(response);
    }

    /**
     * Crear nuevo proyecto
     */
    async createProject(data: CreateProjectRequest): Promise<ApiResponse<any>> {
        const response = await apiClient.post<any>('/projects', data);
        return response;
    }

    /**
     * Actualizar proyecto
     */
    async updateProject(
        projectId: number,
        data: UpdateProjectRequest
    ): Promise<ApiResponse<any>> {
        const response = await apiClient.put<ApiResponse<any>>(`/projects/${projectId}`, data);
        return response;
    }

    /**
     * Eliminar proyecto
     */
    async deleteProject(projectId: number): Promise<ApiResponse> {
        const response = await apiClient.delete<ApiResponse>(`/projects/${projectId}`);
        return response;
    }

    /**
     * Publicar proyecto
     */
    async publishProject(projectId: number): Promise<ApiResponse> {
        const response = await apiClient.post<ApiResponse>(`/projects/${projectId}/publish`);
        return response;
    }

    /**
     * Cancelar proyecto
     */
    async cancelProject(projectId: number): Promise<ApiResponse> {
        const response = await apiClient.post<ApiResponse>(`/projects/${projectId}/cancel`);
        return response;
    }

    /**
     * Buscar proyectos públicos
     */
    async searchProjects(filters?: ProjectFilters): Promise<PaginatedResponse<ProjectDto>> {
        console.log('🔍 [ProjectService] Searching Public Projects', filters);
        const params = new URLSearchParams();
        if (filters?.status) params.append('status', filters.status);
        if (filters?.search) params.append('search', filters.search);

        const query = params.toString();
        const response = await apiClient.get<BackendProjectListResponse>(
            `/projects${query ? `?${query}` : ''}`
        );

        const normalizedProjects = (response.projects || []).map(p => this.normalizeProject(p));

        return {
            success: response.success,
            data: normalizedProjects,
            totalCount: normalizedProjects.length,
            pageNumber: filters?.pageNumber || 1,
            pageSize: filters?.pageSize || 10,
            totalPages: 1
        };
    }
}

export const projectService = new ProjectService();
export default projectService;
