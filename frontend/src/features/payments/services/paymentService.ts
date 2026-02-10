import apiClient from '@/shared/services/api/apiClient';
import { UserBalanceDto, TransactionDto, ApiResponse } from '@/shared/types/api.types';

class PaymentService {
    async getBalance(): Promise<UserBalanceDto> {
        return apiClient.get<UserBalanceDto>('/payments/balance');
    }

    async getTransactions(): Promise<TransactionDto[]> {
        // El backend devuelve ActionResult directamente o envuelto
        return apiClient.get<TransactionDto[]>('/payments/transactions');
    }

    async requestWithdrawal(amount: number): Promise<ApiResponse> {
        return apiClient.post<ApiResponse>('/payments/withdraw', amount);
    }
}

export const paymentService = new PaymentService();
