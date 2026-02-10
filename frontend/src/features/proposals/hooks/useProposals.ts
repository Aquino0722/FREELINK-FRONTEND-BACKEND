import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { proposalService } from '../services/proposalService';
import { QUERY_KEYS } from '@/shared/utils/constants';

export function useCreateProposal() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: any) => proposalService.createProposal(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROPOSALS.MY_PROPOSALS });
            toast.success('Propuesta enviada correctamente');
        },
        onError: (error: any) => {
            console.error('❌ [useCreateProposal] Error:', error);
            const message = error?.response?.data?.message || 'Error al enviar propuesta';
            toast.error(message);
        },
    });
}

export function useProjectProposals(projectId: number) {
    return useQuery({
        queryKey: [...QUERY_KEYS.PROPOSALS.ALL, 'project', projectId],
        queryFn: () => proposalService.getProjectProposals(projectId),
        enabled: !!projectId,
    });
}

export function useAcceptProposal() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => {
            console.log(`[useAcceptProposal] 🚀 Starting mutation for ID: ${id}`);
            return proposalService.acceptProposal(id);
        },
        onSuccess: (data) => {
            console.log('[useAcceptProposal] ✅ Success:', data);
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROPOSALS.ALL });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS.ALL });
            // Add a small delay and force refetch
            setTimeout(() => {
                queryClient.refetchQueries({ queryKey: QUERY_KEYS.PROPOSALS.ALL });
            }, 500);
            toast.success('Propuesta aceptada correctamente. Se ha generado un contrato.');
        },
        onError: (error: any) => {
            console.error('❌ [useAcceptProposal] Error:', error);
            const message = error.message || 'Error al aceptar propuesta';
            toast.error(message);
        },
    });
}

export function useRejectProposal() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, reason }: { id: number; reason?: string }) => {
            console.log(`[useRejectProposal] 🚀 Starting mutation for ID: ${id}, Reason: ${reason}`);
            return proposalService.rejectProposal(id, reason);
        },
        onSuccess: () => {
            console.log('[useRejectProposal] ✅ Success');
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROPOSALS.ALL });
            toast.success('Propuesta rechazada correctamente');
        },
        onError: (error: any) => {
            console.error('❌ [useRejectProposal] Error:', error);
            const message = error.message || 'Error al rechazar propuesta';
            toast.error(message);
        },
    });
}

export function useRequestChanges() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, reason }: { id: number; reason: string }) => {
            console.log(`[useRequestChanges] 🚀 Starting mutation for ID: ${id}, Reason: ${reason}`);
            return proposalService.requestChanges(id, reason);
        },
        onSuccess: () => {
            console.log('[useRequestChanges] ✅ Success');
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROPOSALS.ALL });
            toast.success('Cambios solicitados correctamente');
        },
        onError: (error: any) => {
            console.error('❌ [useRequestChanges] Error:', error);
            const message = error.message || 'Error al solicitar cambios';
            toast.error(message);
        },
    });
}
