import { motion } from 'framer-motion';
import { Plus, Briefcase, ExternalLink, MoreVertical, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, Button, Badge } from '@/shared/components/ui';
import { Link } from 'react-router-dom';
import { APP_ROUTES, PROJECT_STATUS_COLORS } from '@/shared/utils/constants';
import { useProjects } from '../hooks/useProjects';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { ErrorDisplay } from '@/shared/components/feedback/ErrorDisplay';

export default function ClientProjectsPage() {
    const { data: response, isLoading, error, refetch } = useProjects();
    const projects = response?.data || [];

    console.log('🖥️ [ClientProjectsPage] Rendering', {
        isLoading,
        error,
        projectsCount: projects.length,
        fullResponse: response
    });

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
                title="Error al cargar proyectos"
                message="No pudimos obtener tu lista de proyectos. Por favor intenta de nuevo."
                onRetry={refetch}
            />
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Mis Proyectos</h1>
                    <p className="text-slate-500 dark:text-slate-400">Administra tus ofertas de trabajo y proyectos activos.</p>
                </div>
                <Link to={APP_ROUTES.CLIENT.CREATE_PROJECT}>
                    <Button className="rounded-xl shadow-lg shadow-primary/20 w-full md:w-auto">
                        <Plus className="w-4 h-4 mr-2" />
                        Nuevo Proyecto
                    </Button>
                </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Buscar por título..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                </div>
                <Button variant="outline" className="rounded-2xl border-slate-200 dark:border-slate-800">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros
                </Button>
            </div>

            {projects.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center min-h-[400px] rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-12 text-center"
                >
                    <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6 text-slate-400">
                        <Briefcase className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Aún no has creado proyectos</h3>
                    <p className="text-slate-500 max-w-sm mb-8">
                        Publica tu primer proyecto para empezar a recibir propuestas de los mejores profesionales.
                    </p>
                    <Link to={APP_ROUTES.CLIENT.CREATE_PROJECT}>
                        <Button className="rounded-xl shadow-lg shadow-primary/20">
                            Publicar mi primer proyecto
                        </Button>
                    </Link>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <motion.div key={project.projectId} layout>
                            <Card className="rounded-3xl border-slate-200 dark:border-slate-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-primary/5 transition-all group h-full flex flex-col">
                                <CardHeader className="flex flex-row items-start justify-between pb-2">
                                    <Badge className={PROJECT_STATUS_COLORS[project.projectStatus] || 'bg-slate-100 text-slate-800'}>
                                        {project.projectStatus}
                                    </Badge>
                                    <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical className="w-4 h-4" />
                                    </Button>
                                </CardHeader>
                                <CardContent className="flex-grow flex flex-col">
                                    <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white line-clamp-2">{project.title}</h3>
                                    <p className="text-sm text-slate-500 mb-6 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-900 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Presupuesto</p>
                                            <p className="font-bold text-primary">${project.budget.toLocaleString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Propuestas</p>
                                            <p className="font-bold text-slate-900 dark:text-white">{project.applicationCount || 0}</p>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex gap-2">
                                        <Link to={`/client/projects/${project.projectId}`} className="flex-1">
                                            <Button className="w-full rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white border-none text-xs font-bold">
                                                Detalles
                                            </Button>
                                        </Link>
                                        <Link to={`/client/projects/${project.projectId}/proposals`} className="flex-1">
                                            <Button className="w-full rounded-xl shadow-lg shadow-primary/10 text-xs font-bold">
                                                Ver Propuestas
                                                <ExternalLink className="w-3 h-3 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
