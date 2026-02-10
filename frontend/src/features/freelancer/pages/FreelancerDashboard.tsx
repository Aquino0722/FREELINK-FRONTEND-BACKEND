import { motion } from 'framer-motion';
import { Briefcase, Star, DollarSign, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/shared/components/ui';
import { Link } from 'react-router-dom';
import { APP_ROUTES } from '@/shared/utils/constants';

export default function FreelancerDashboard() {
    const stats = [
        { label: 'Proyectos Activos', value: '0', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Calificación Media', value: '0.0', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        { label: 'Ganancias Totales', value: '$0.00', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
        { label: 'Horas Trabajadas', value: '0h', icon: Clock, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Panel de Freelancer</h1>
                    <p className="text-slate-500 dark:text-slate-400">Potencia tu carrera profesional y encuentra nuevos retos.</p>
                </div>
                <Link to={APP_ROUTES.FREELANCER.BROWSE_PROJECTS}>
                    <Button className="rounded-xl shadow-lg shadow-primary/20">
                        Explorar Proyectos
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="rounded-3xl border-slate-200 dark:border-slate-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium text-slate-500">{stat.label}</CardTitle>
                                <div className={`${stat.bg} ${stat.color} p-2 rounded-xl`}>
                                    <stat.icon className="w-4 h-4" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="rounded-3xl border-slate-200 dark:border-slate-800">
                    <CardHeader>
                        <CardTitle>Propuestas Recientes</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <Briefcase className="w-8 h-8 text-slate-300" />
                        </div>
                        <p className="text-slate-500 mb-4">No has enviado ninguna propuesta aún.</p>
                        <Link to={APP_ROUTES.FREELANCER.BROWSE_PROJECTS}>
                            <Button variant="outline" className="rounded-xl">Buscar proyectos disponibles</Button>
                        </Link>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-slate-200 dark:border-slate-800">
                    <CardHeader>
                        <CardTitle>Proyectos en Curso</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <Clock className="w-8 h-8 text-slate-300" />
                        </div>
                        <p className="text-slate-500">No tienes proyectos en curso en este momento.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
