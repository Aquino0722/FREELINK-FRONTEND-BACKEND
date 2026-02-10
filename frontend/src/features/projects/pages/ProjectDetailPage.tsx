import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, DollarSign, Clock, User, CheckCircle2 } from 'lucide-react';
import { Button, Card, CardContent, Badge } from '@/shared/components/ui';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { ErrorDisplay } from '@/shared/components/feedback/ErrorDisplay';
import { useProject } from '../hooks/useProjects';
import { formatDate } from '@/shared/utils/formatters';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { ProjectProposals } from '../components/ProjectProposals';

export default function ProjectDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const projectId = parseInt(id || '0');

    const { data: project, isLoading, error, refetch } = useProject(projectId);

    const isOwner = user?.userId === project?.clientId;
    console.log('--- DEBUG OWNERSHIP ---');
    console.log('Logged User ID:', user?.userId);
    console.log('Project Client ID:', project?.clientId);
    console.log('Is Owner?', isOwner);
    console.log('-----------------------');

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error || !project) {
        return (
            <ErrorDisplay
                title="Proyecto no encontrado"
                message="No pudimos cargar los detalles del proyecto solicitado."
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
                        <div className="flex items-center gap-2 mb-1">
                            <Badge className="bg-primary/10 text-primary border-none rounded-lg px-2">
                                {project.projectStatus}
                            </Badge>
                            <span className="text-xs text-slate-400">Publicado el {formatDate(project.createdAt, 'PPP')}</span>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{project.title}</h1>
                    </div>
                </div>

                {isOwner && (
                    <div className="flex gap-3">
                        <Button variant="outline" className="rounded-xl px-6">Editar Proyecto</Button>
                        <Button className="rounded-xl px-6 bg-red-600 hover:bg-red-700 text-white border-none shadow-lg shadow-red-200">Cancelar Proyecto</Button>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card className="rounded-[2.5rem] border-slate-200 dark:border-slate-800 overflow-hidden">
                        <CardContent className="p-8 md:p-10 space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Descripción</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                                    {project.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Habilidades Requeridas</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.requiredSkills?.map((skill) => (
                                        <Badge key={skill.skillId} variant="secondary" className="rounded-xl px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-none font-medium">
                                            {skill.skillName}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-[2.5rem] border-slate-200 dark:border-slate-800">
                        <CardContent className="p-8 md:p-10">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Propuestas de Freelancers</h3>
                                <Badge className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-none rounded-lg">
                                    {project.applicationCount || 0} Propuestas
                                </Badge>
                            </div>

                            <ProjectProposals projectId={projectId} isOwner={isOwner} />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="rounded-[2.5rem] border-slate-200 dark:border-slate-800 bg-gradient-to-br from-primary/5 to-transparent">
                        <CardContent className="p-8 space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                        <DollarSign className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium">Presupuesto</p>
                                        <p className="text-xl font-bold text-slate-900 dark:text-white font-mono">${project.budget.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium">Fecha Límite</p>
                                        <p className="text-lg font-bold text-slate-900 dark:text-white">{formatDate(project.deadlineDate, 'PP')}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-600">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium">Estado</p>
                                        <p className="text-lg font-bold text-slate-900 dark:text-white">{project.projectStatus}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-[2.5rem] border-slate-200 dark:border-slate-800">
                        <CardContent className="p-8">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Información del Cliente</h3>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">{project.clientName}</p>
                                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                                        <CheckCircle2 className="w-3 h-3" />
                                        <span>Identidad Verificada</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
