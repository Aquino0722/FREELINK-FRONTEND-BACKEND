import { useProjectProposals, useAcceptProposal, useRejectProposal, useRequestChanges } from '@/features/proposals/hooks/useProposals';
import { Card, CardContent, Button, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, Label } from '@/shared/components/ui';
import { Users, DollarSign, Check, X, FileText, ChevronRight, MessageSquare, AlertCircle } from 'lucide-react';
import { formatDate } from '@/shared/utils/formatters';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { useState } from 'react';
import { ProposalDto } from '@/shared/types/api.types';
import { PROPOSAL_STATUS_COLORS } from '@/shared/utils/constants';

interface ProjectProposalsProps {
    projectId: number;
    isOwner: boolean;
}

export function ProjectProposals({ projectId, isOwner }: ProjectProposalsProps) {
    const { data: proposals, isLoading, error } = useProjectProposals(projectId);
    const { mutate: acceptProposal, isPending: isAccepting } = useAcceptProposal();
    const { mutate: rejectProposal, isPending: isRejecting } = useRejectProposal();
    const { mutate: requestChanges, isPending: isRequesting } = useRequestChanges();

    // Dialog States
    const [actionType, setActionType] = useState<'accept' | 'reject' | 'request' | null>(null);
    const [selectedProposal, setSelectedProposal] = useState<ProposalDto | null>(null);
    const [reason, setReason] = useState('');

    if (!isOwner) return null;

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <Spinner />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center bg-red-50 rounded-[2rem] border border-red-100">
                <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-red-900 mb-2">Error al cargar propuestas</h4>
                <p className="text-red-600">No se pudieron recuperar las propuestas. Por favor, intenta de nuevo.</p>
            </div>
        );
    }

    if (!proposals || proposals.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[2rem]">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-slate-300" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Aún no hay propuestas</h4>
                <p className="text-slate-500 max-w-xs">
                    Las propuestas de los freelancers aparecerán aquí una vez que empiecen a aplicar a tu proyecto.
                </p>
            </div>
        );
    }

    const openDialog = (type: 'accept' | 'reject' | 'request', proposal: ProposalDto) => {
        console.log(`[ProjectProposals] Open Dialog: ${type} for proposal ${proposal.proposalId}`);
        setActionType(type);
        setSelectedProposal(proposal);
        setReason('');
    };

    const closeDialog = () => {
        setActionType(null);
        setSelectedProposal(null);
        setReason('');
    };

    const handleConfirm = () => {
        if (!selectedProposal || !actionType) {
            console.error('❌ [ProjectProposals] Missing proposal or action type', { selectedProposal, actionType });
            return;
        }

        const proposalId = selectedProposal.proposalId;
        console.log(`🎯 [ProjectProposals] Triggering ${actionType} for ID: ${proposalId}`);

        const onSuccess = () => {
            console.log(`✨ [ProjectProposals] Action ${actionType} completed successfully`);
            closeDialog();
        };

        if (actionType === 'accept') {
            acceptProposal(proposalId, { onSuccess });
        } else if (actionType === 'reject') {
            rejectProposal({ id: proposalId, reason }, { onSuccess });
        } else if (actionType === 'request') {
            requestChanges({ id: proposalId, reason }, { onSuccess });
        }
    };

    return (
        <>
            <div className="space-y-4">
                {proposals.map((proposal) => {
                    const status = proposal.proposalStatus;
                    const canAccept = status === 'Enviada' || status === 'En Negociación';
                    const canReject = status !== 'Aceptada' && status !== 'Rechazada';
                    const canRequestChanges = status === 'Enviada';
                    const isCompletedStatus = status === 'Aceptada' || status === 'Rechazada';

                    return (
                        <Card key={proposal.proposalId} className="rounded-[2rem] border-slate-100 dark:border-slate-800 hover:shadow-md transition-all overflow-hidden bg-white dark:bg-slate-900">
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                            {proposal.freelancerName.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white text-lg">{proposal.freelancerName}</h4>
                                            <div className="flex items-center gap-3 mt-1">
                                                <Badge variant="outline" className={`rounded-lg border-none px-2 py-0.5 text-xs font-semibold ${PROPOSAL_STATUS_COLORS[status] || 'bg-slate-100 text-slate-600'}`}>
                                                    {status}
                                                </Badge>
                                                <span className="text-xs text-slate-400 font-medium">v{proposal.versionNumber} • Enviada el {formatDate(proposal.createdAt, 'PP')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-4 md:gap-8">
                                        <div className="flex items-center gap-2">
                                            <DollarSign className="w-4 h-4 text-slate-400" />
                                            <span className="font-bold text-slate-900 dark:text-white font-mono text-xl">
                                                ${proposal.totalCost.toLocaleString()}
                                            </span>
                                        </div>

                                        {!isCompletedStatus && (
                                            <div className="flex gap-2">
                                                {canAccept && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        className="rounded-xl bg-green-600 hover:bg-green-700 text-white border-none h-10 px-4 font-bold transition-all shadow-sm active:scale-95"
                                                        onClick={() => openDialog('accept', proposal)}
                                                        disabled={isAccepting || isRejecting || isRequesting}
                                                    >
                                                        <Check className="w-4 h-4 mr-1.5" />
                                                        Aceptar
                                                    </Button>
                                                )}
                                                {canRequestChanges && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="rounded-xl border-orange-200 text-orange-600 hover:bg-orange-50 h-10 px-4 font-bold transition-all active:scale-95"
                                                        onClick={() => openDialog('request', proposal)}
                                                        disabled={isAccepting || isRejecting || isRequesting}
                                                    >
                                                        <MessageSquare className="w-4 h-4 mr-1.5" />
                                                        Pedir Cambios
                                                    </Button>
                                                )}
                                                {canReject && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        className="rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 h-10 px-4 font-bold transition-all active:scale-95"
                                                        onClick={() => openDialog('reject', proposal)}
                                                        disabled={isAccepting || isRejecting || isRequesting}
                                                    >
                                                        <X className="w-4 h-4 mr-1.5" />
                                                        Rechazar
                                                    </Button>
                                                )}
                                            </div>
                                        )}

                                        {status === 'Aceptada' && (
                                            <div className="flex items-center gap-2 text-green-600 font-bold px-4 py-2 bg-green-50 rounded-xl border border-green-100">
                                                <Check className="w-5 h-5" />
                                                <span>Seleccionada</span>
                                            </div>
                                        )}
                                        {status === 'Rechazada' && (
                                            <div className="flex items-center gap-2 text-slate-400 font-bold px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 italic">
                                                <X className="w-5 h-5" />
                                                <span>Rechazada</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center text-sm">
                                    <div className="flex gap-4 items-center">
                                        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                                            <FileText className="w-4 h-4" />
                                            <span>Detalles de la oferta</span>
                                        </div>
                                    </div>
                                    <Button variant="link" className="text-primary font-bold p-0 h-auto hover:no-underline group">
                                        Revisar Propuesta Completa <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Confirmation Dialog */}
            <Dialog open={!!actionType} onOpenChange={(open) => !open && closeDialog()}>
                <DialogContent className="max-w-md rounded-[2.5rem] p-8">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                            {actionType === 'accept' && 'Aceptar Propuesta'}
                            {actionType === 'reject' && 'Rechazar Propuesta'}
                            {actionType === 'request' && 'Solicitar Cambios'}
                        </DialogTitle>
                        <DialogDescription className="text-slate-500 mt-2">
                            {actionType === 'accept' && `¿Estás seguro de que deseas aceptar la propuesta de ${selectedProposal?.freelancerName}? Se generará un contrato automáticamente por $${selectedProposal?.totalCost.toLocaleString()}.`}
                            {actionType === 'reject' && `¿Por qué deseas rechazar la propuesta de ${selectedProposal?.freelancerName}?`}
                            {actionType === 'request' && `Describe los cambios que necesitas que ${selectedProposal?.freelancerName} realice en su propuesta.`}
                        </DialogDescription>
                    </DialogHeader>

                    {(actionType === 'reject' || actionType === 'request') && (
                        <div className="py-4 space-y-2">
                            <Label htmlFor="reason" className="font-bold">Motivo / Instrucciones</Label>
                            <textarea
                                id="reason"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                className="w-full min-h-[100px] p-4 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                placeholder={actionType === 'reject' ? "Opcional: Breve explicación del motivo..." : "Escribe aquí los ajustes necesarios..."}
                            />
                        </div>
                    )}

                    <DialogFooter className="mt-6 flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            className="flex-1 rounded-xl h-12 font-bold"
                            onClick={() => {
                                console.log('[ProjectProposals] Cancel clicked');
                                closeDialog();
                            }}
                            disabled={isAccepting || isRejecting || isRequesting}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="button"
                            className={`flex-1 rounded-xl h-12 font-bold shadow-lg ${actionType === 'accept' ? 'bg-green-600 hover:bg-green-700 shadow-green-100' :
                                actionType === 'reject' ? 'bg-red-600 hover:bg-red-700 shadow-red-100' :
                                    'bg-orange-600 hover:bg-orange-700 shadow-orange-100'
                                }`}
                            onClick={() => {
                                console.log('[ProjectProposals] ACTION TRIGGERED: Confirmar Button Clicked');
                                handleConfirm();
                            }}
                            disabled={(actionType === 'request' && !reason.trim()) || isAccepting || isRejecting || isRequesting}
                        >
                            {(isAccepting || isRejecting || isRequesting) ? (
                                <Spinner size="sm" className="mr-2" />
                            ) : (
                                actionType === 'accept' ? <Check className="w-4 h-4 mr-2" /> :
                                    actionType === 'reject' ? <X className="w-4 h-4 mr-2" /> :
                                        <MessageSquare className="w-4 h-4 mr-2" />
                            )}
                            Confirmar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
