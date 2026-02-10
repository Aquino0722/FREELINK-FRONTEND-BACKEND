import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, User, MessageSquare, CheckCircle2, XCircle, Clock, Check, X } from 'lucide-react';
import { Button, Card, CardContent, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, Label } from '@/shared/components/ui';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { ErrorDisplay } from '@/shared/components/feedback/ErrorDisplay';
import { useProjectProposals, useAcceptProposal, useRejectProposal, useRequestChanges } from '../hooks/useProposals';
import { useProject } from '@/features/projects/hooks/useProjects';
import { formatDate } from '@/shared/utils/formatters';
import { useState } from 'react';
import { ProposalDto } from '@/shared/types/api.types';
import { PROPOSAL_STATUS_COLORS } from '@/shared/utils/constants';

export default function ProjectProposalsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const projectId = parseInt(id || '0');

    const { data: project, isLoading: isLoadingProject } = useProject(projectId);
    const { data: proposals, isLoading: isLoadingProposals, error, refetch } = useProjectProposals(projectId);

    const { mutate: acceptProposal, isPending: isAccepting } = useAcceptProposal();
    const { mutate: rejectProposal, isPending: isRejecting } = useRejectProposal();
    const { mutate: requestChanges, isPending: isRequesting } = useRequestChanges();

    // Dialog States
    const [actionType, setActionType] = useState<'accept' | 'reject' | 'request' | null>(null);
    const [selectedProposal, setSelectedProposal] = useState<ProposalDto | null>(null);
    const [reason, setReason] = useState('');

    const openDialog = (type: 'accept' | 'reject' | 'request', proposal: ProposalDto) => {
        console.log(`[ProjectProposalsPage] Open Dialog: ${type} for proposal ${proposal.proposalId}`);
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
            console.error('❌ [ProjectProposalsPage] Missing proposal or action type');
            return;
        }

        const proposalId = selectedProposal.proposalId;
        console.log(`🎯 [ProjectProposalsPage] Triggering ${actionType} for ID: ${proposalId}`);

        const onSuccess = () => {
            console.log(`✨ [ProjectProposalsPage] Action ${actionType} completed successfully`);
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

    if (isLoadingProject || isLoadingProposals) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error) {
        return (
            <ErrorDisplay
                title="Error al cargar propuestas"
                message="No pudimos obtener la lista de propuestas para este proyecto."
                onRetry={refetch}
            />
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full h-10 w-10 border border-slate-200 dark:border-slate-800"
                        onClick={() => navigate(-1)}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Propuestas Recibidas</h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Proyecto: <span className="font-bold text-slate-700 dark:text-slate-300">{project?.title}</span>
                        </p>
                    </div>
                </div>
            </div>

            {proposals?.length === 0 ? (
                <Card className="rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-12 text-center">
                    <CardContent className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                            <MessageSquare className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Aún no hay propuestas</h3>
                        <p className="text-slate-500 max-w-sm">
                            Las propuestas de los freelancers aparecerán aquí conforme apliquen a tu proyecto.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {proposals?.map((proposal, index) => (
                        <motion.div
                            key={proposal.proposalId}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="rounded-[2rem] border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all overflow-hidden group">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        <div className="flex-grow p-8 space-y-6">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                        <User className="w-7 h-7" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{proposal.freelancerName}</h3>
                                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                                            <Clock className="w-4 h-4" />
                                                            <span>Enviada el {formatDate(proposal.createdAt, 'PP')}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Badge className="bg-primary/10 text-primary border-none rounded-lg px-3 py-1">
                                                    v{proposal.versionNumber}
                                                </Badge>
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-50 dark:border-slate-900">
                                                <div className="space-y-1">
                                                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Oferta</p>
                                                    <p className="text-lg font-bold text-primary">${proposal.totalCost.toLocaleString()}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Estado</p>
                                                    <Badge variant="outline" className={`rounded-lg border-none px-2 py-0.5 text-xs font-semibold ${PROPOSAL_STATUS_COLORS[proposal.proposalStatus] || 'bg-slate-100 text-slate-600'}`}>
                                                        {proposal.proposalStatus}
                                                    </Badge>
                                                </div>
                                            </div>

                                            <div className="flex gap-3 pt-2">
                                                <Button className="rounded-xl px-6 font-bold shadow-lg shadow-primary/10">
                                                    Ver Detalle Completo
                                                </Button>
                                                <Button variant="outline" className="rounded-xl px-6 font-bold border-slate-200">
                                                    Enviar Mensaje
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="md:w-64 bg-slate-50 dark:bg-slate-900/50 p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 space-y-3">
                                            {proposal.proposalStatus === 'Enviada' || proposal.proposalStatus === 'En Negociación' ? (
                                                <>
                                                    <Button
                                                        type="button"
                                                        className="w-full rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg shadow-green-100 border-none transition-all hover:scale-[1.02]"
                                                        onClick={() => openDialog('accept', proposal)}
                                                        disabled={isAccepting || isRejecting || isRequesting}
                                                    >
                                                        <CheckCircle2 className="w-4 h-4 mr-2" />
                                                        Aceptar
                                                    </Button>
                                                    {proposal.proposalStatus === 'Enviada' && (
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            className="w-full rounded-xl font-bold border-slate-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-all"
                                                            onClick={() => openDialog('request', proposal)}
                                                            disabled={isAccepting || isRejecting || isRequesting}
                                                        >
                                                            <Clock className="w-4 h-4 mr-2" />
                                                            Pedir Cambios
                                                        </Button>
                                                    )}
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        className="w-full rounded-xl font-bold text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                                                        onClick={() => openDialog('reject', proposal)}
                                                        disabled={isAccepting || isRejecting || isRequesting}
                                                    >
                                                        <XCircle className="w-4 h-4 mr-2" />
                                                        Rechazar
                                                    </Button>
                                                </>
                                            ) : (
                                                <div className="text-center p-4">
                                                    <Badge className={`rounded-lg border-none px-3 py-1 text-sm font-bold ${PROPOSAL_STATUS_COLORS[proposal.proposalStatus]}`}>
                                                        {proposal.proposalStatus}
                                                    </Badge>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}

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
                            onClick={closeDialog}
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
                            onClick={handleConfirm}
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
        </div>
    );
}
