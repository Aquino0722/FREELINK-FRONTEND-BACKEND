import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    Button,
    Input,
    Label,
} from '@/shared/components/ui';
import { ProjectDto } from '@/shared/types/api.types';
import { useCreateProposal } from '../hooks/useProposals';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Loader2, Send } from 'lucide-react';

const applySchema = z.object({
    totalCost: z.number().min(5, 'El costo mínimo es $5'),
    message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
});

type ApplyFormData = z.infer<typeof applySchema>;

interface ApplyProposalModalProps {
    project: ProjectDto | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ApplyProposalModal({ project, isOpen, onClose }: ApplyProposalModalProps) {
    const { user } = useAuth();
    const { mutate: createProposal, isPending } = useCreateProposal();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ApplyFormData>({
        resolver: zodResolver(applySchema),
        defaultValues: {
            totalCost: project?.budget || 0,
        },
    });

    const onSubmit = (data: ApplyFormData) => {
        if (!project || !user) return;

        // Construir el objeto complejo que espera el backend
        const proposalRequest = {
            projectId: project.projectId,
            freelancerId: user.userId,
            totalCost: data.totalCost,
            costBreakdown: [
                {
                    itemDescription: "Desarrollo del proyecto",
                    amount: data.totalCost,
                    itemOrder: 1
                }
            ],
            timeline: [
                {
                    milestoneName: "Entrega Final",
                    description: data.message,
                    estimatedDuration: 7, // Placeholder 7 días
                    itemOrder: 1
                }
            ],
            deliverables: [
                {
                    deliverableName: "Proyecto Completado",
                    description: "Todo el código fuente y activos",
                    itemOrder: 1
                }
            ]
        };

        console.log('📤 [ApplyProposalModal] Submitting Proposal:', proposalRequest);

        createProposal(proposalRequest, {
            onSuccess: (response) => {
                console.log('✅ [ApplyProposalModal] Proposal Success:', response);
                reset();
                onClose();
            },
            onError: (error: any) => {
                console.error('❌ [ApplyProposalModal] Proposal Error:', error.response?.data || error.message);
            }
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[500px] rounded-[2rem]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Enviar Propuesta</DialogTitle>
                    <DialogDescription>
                        Estás aplicando a: <span className="font-bold text-slate-900">{project?.title}</span>
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4">
                    <div className="space-y-2">
                        <Label>Tu Oferta (USD)</Label>
                        <Input
                            type="number"
                            {...register('totalCost', { valueAsNumber: true })}
                            className="h-12 rounded-xl"
                        />
                        {errors.totalCost && <p className="text-xs text-destructive">{errors.totalCost.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label>Mensaje para el Cliente</Label>
                        <textarea
                            {...register('message')}
                            className="w-full min-h-[120px] p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            placeholder="Describe por qué eres el mejor para este trabajo..."
                        />
                        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            disabled={isPending}
                            className="flex-1 rounded-xl h-12 font-bold"
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="flex-1 rounded-xl h-12 font-bold shadow-lg shadow-primary/20"
                        >
                            {isPending ? (
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                                <Send className="w-4 h-4 mr-2" />
                            )}
                            Enviar Propuesta
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
