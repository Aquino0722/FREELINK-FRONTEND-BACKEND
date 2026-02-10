import apiClient from '@/shared/services/api/apiClient';
import { ProposalDto, PaginatedResponse, ApiResponse } from '@/shared/types/api.types';

class ProposalService {
    async getMyProposals(): Promise<PaginatedResponse<ProposalDto>> {
        return apiClient.get<PaginatedResponse<ProposalDto>>('/proposals/my');
    }

    async getProjectProposals(projectId: number): Promise<ProposalDto[]> {
        console.log(`🔍 [ProposalService] Fetching proposals for project: ${projectId}`);
        const response = await apiClient.get<any>(`/proposals/projects/${projectId}`);
        return response.proposals || [];
    }

    async createProposal(data: any): Promise<ApiResponse<ProposalDto>> {
        console.log('🚀 [ProposalService] Creating Proposal:', data);
        try {
            const response = await apiClient.post<ApiResponse<ProposalDto>>('/proposals', data);
            console.log('✅ [ProposalService] Proposal Created:', response);
            return response;
        } catch (error) {
            console.error('❌ [ProposalService] Error:', error);
            throw error;
        }
    }

    async acceptProposal(id: number): Promise<ApiResponse<{ contractId: number }>> {
        console.log(`🚀 [ProposalService] Accepting Proposal: ${id}`);
        return apiClient.post<any>(`/proposals/${id}/accept`, {});
    }

    async rejectProposal(id: number, reason?: string): Promise<ApiResponse<void>> {
        console.log(`🚀 [ProposalService] Rejecting Proposal: ${id}`);
        return apiClient.post<any>(`/proposals/${id}/reject`, { rejectionReason: reason });
    }

    async requestChanges(id: number, reason: string): Promise<ApiResponse<void>> {
        console.log(`🚀 [ProposalService] Requesting Changes: ${id}`);
        return apiClient.post<any>(`/proposals/${id}/request-changes`, { changeReason: reason });
    }
}

export const proposalService = new ProposalService();
