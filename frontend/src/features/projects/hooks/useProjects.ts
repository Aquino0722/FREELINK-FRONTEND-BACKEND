import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    projectService,
    CreateProjectRequest,
    UpdateProjectRequest,
    ProjectFilters,
} from '../services/projectService';
import { QUERY_KEYS } from '@/shared/utils/constants';

/**
 * Hook para obtener la lista de proyectos del usuario
 */
export function useProjects(filters?: ProjectFilters) {
    return useQuery({
        queryKey: [...QUERY_KEYS.PROJECTS.MY_PROJECTS, filters],
        queryFn: () => projectService.getMyProjects(filters),
        staleTime: 2 * 60 * 1000, // 2 minutos
    });
}

/**
 * Hook para obtener un proyecto específico por ID
 */
export function useProject(projectId: number) {
    return useQuery({
        queryKey: QUERY_KEYS.PROJECTS.BY_ID(projectId),
        queryFn: () => projectService.getProjectById(projectId),
        enabled: !!projectId,
        staleTime: 5 * 60 * 1000,
    });
}

/**
 * Hook para crear un nuevo proyecto
 */
export function useCreateProject() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (data: CreateProjectRequest) => projectService.createProject(data),
        onSuccess: (response: any) => {
            console.log('📬 [Mutation Success] Create Project Response:', response);
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            toast.success('Proyecto creado exitosamente');

            // Navegar al detalle del proyecto creado
            // El backend devuelve projectId en la raíz del objeto
            if (response?.projectId) {
                console.log(`📍 Navigating to new project: ${response.projectId}`);
                navigate(`/client/projects/${response.projectId}`);
            } else {
                console.warn('⚠️ No ProjectId found in response, navigating to list');
                navigate('/client/projects');
            }
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Error al crear proyecto';
            toast.error(message);
        },
    });
}

/**
 * Hook para actualizar un proyecto existente
 */
export function useUpdateProject(projectId: number) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (data: UpdateProjectRequest) =>
            projectService.updateProject(projectId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.BY_ID(projectId) });
            toast.success('Proyecto actualizado correctamente');
            navigate(`/client/projects/${projectId}`);
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Error al actualizar proyecto';
            toast.error(message);
        },
    });
}

/**
 * Hook para eliminar un proyecto
 */
export function useDeleteProject() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (projectId: number) => projectService.deleteProject(projectId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            toast.success('Proyecto eliminado correctamente');
            navigate('/client/projects');
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Error al eliminar proyecto';
            toast.error(message);
        },
    });
}

/**
 * Hook para publicar un proyecto
 */
export function usePublishProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (projectId: number) => projectService.publishProject(projectId),
        onSuccess: (_, projectId) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.BY_ID(projectId) });
            toast.success('Proyecto publicado exitosamente');
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Error al publicar proyecto';
            toast.error(message);
        },
    });
}

/**
 * Hook para cancelar un proyecto
 */
export function useCancelProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (projectId: number) => projectService.cancelProject(projectId),
        onSuccess: (_, projectId) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.BY_ID(projectId) });
            toast.success('Proyecto cancelado');
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message || 'Error al cancelar proyecto';
            toast.error(message);
        },
    });
}
/**
 * Hook para buscar proyectos públicos
 */
export function useSearchProjects(filters?: ProjectFilters) {
    return useQuery({
        queryKey: QUERY_KEYS.PROJECTS.SEARCH(filters),
        queryFn: () => projectService.searchProjects(filters),
        staleTime: 5 * 60 * 1000,
    });
}
