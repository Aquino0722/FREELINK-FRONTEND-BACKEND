import { motion } from 'framer-motion';
import { Search, Filter, Briefcase, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Card, CardContent, Button, Badge, Input } from '@/shared/components/ui';
import { useSearchProjects } from '../hooks/useProjects';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { ErrorDisplay } from '@/shared/components/feedback/ErrorDisplay';
import { formatRelativeTime } from '@/shared/utils/formatters';

import { useState } from 'react';
import { ApplyProposalModal } from '@/features/proposals/components/ApplyProposalModal';
import { ProjectDto } from '@/shared/types/api.types';

export default function BrowseProjectsPage() {
    const { data: response, isLoading, error, refetch } = useSearchProjects();
    const projects = response?.data || [];

    console.log('🖥️ [BrowseProjectsPage] Rendering', {
        isLoading,
        error,
        projectsCount: projects.length,
        fullResponse: response
    });

    const [selectedProject, setSelectedProject] = useState<ProjectDto | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleApply = (project: ProjectDto) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error) {
        return (
            <ErrorDisplay
                title="Error al buscar proyectos"
                message="No pudimos obtener la lista de proyectos disponibles. Por favor intenta de nuevo."
                onRetry={refetch}
            />
        );
    }

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 md:p-12 rounded-[2.5rem] border border-primary/10">
                <div className="max-w-2xl">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Explora Oportunidades</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                        Encuentra el proyecto perfecto para tus habilidades y empieza a ganar hoy mismo.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <Input
                                placeholder="¿Qué estás buscando? (Ej: React, UI Design...)"
                                className="h-14 pl-12 rounded-2xl bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none border-none focus:ring-4 focus:ring-primary/20 transition-all text-lg"
                            />
                        </div>
                        <Button className="h-14 px-8 rounded-2xl font-bold shadow-xl shadow-primary/20">
                            Buscar Proyectos
                        </Button>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Proyectos Disponibles ({projects.length})</h2>
                <Button variant="outline" className="rounded-xl border-slate-200 dark:border-slate-800">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros Avanzados
                </Button>
            </div>

            {projects.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center min-h-[300px] rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-12 text-center"
                >
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-400">
                        <Briefcase className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No hay proyectos disponibles</h3>
                    <p className="text-slate-500 max-w-sm">
                        Parece que no hay proyectos públicos en este momento. Vuelve más tarde o intenta con otros filtros.
                    </p>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {projects.map((project) => (
                        <motion.div key={project.projectId} layout>
                            <Card className="rounded-3xl border-slate-200 dark:border-slate-800 hover:shadow-xl hover:shadow-slate-200/50 transition-all group overflow-hidden">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        <div className="flex-grow p-8">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors cursor-pointer">
                                                        {project.title}
                                                    </h3>
                                                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                                        <span className="flex items-center gap-1.5">
                                                            <Clock className="w-4 h-4" />
                                                            Publicado {formatRelativeTime(project.createdAt)}
                                                        </span>
                                                        <span className="flex items-center gap-1.5 text-green-600 font-medium">
                                                            <DollarSign className="w-4 h-4" />
                                                            ${project.budget.toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="text-slate-600 dark:text-slate-400 line-clamp-3 mb-6">
                                                {project.description}
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {project.requiredSkills?.map((skill) => (
                                                    <Badge key={skill.skillId} variant="outline" className="rounded-lg px-3 py-1 bg-slate-50 dark:bg-slate-900">
                                                        {skill.skillName}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="md:w-64 bg-slate-50 dark:bg-slate-900/50 p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800">
                                            <Button
                                                onClick={() => handleApply(project)}
                                                className="w-full rounded-xl py-6 font-bold shadow-lg shadow-primary/10 mb-4 transition-all hover:scale-[1.02]"
                                            >
                                                Aplicar Ahora
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Button>
                                            <p className="text-xs text-center text-slate-500">
                                                {project.applicationCount || 0} propuestas enviadas
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}

            <ApplyProposalModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
