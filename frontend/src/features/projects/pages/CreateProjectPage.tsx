import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, Calendar, List, ChevronLeft, Loader2, Rocket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Label, Card, CardContent } from '@/shared/components/ui';
import { useCreateProject } from '../hooks/useProjects';

const createProjectSchema = z.object({
    title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
    description: z.string().min(20, 'La descripción debe ser más detallada (mínimo 20 caracteres)'),
    budget: z.number().min(5, 'El presupuesto mínimo es $5'),
    deadlineDate: z.string().min(1, 'La fecha límite es requerida'),
    requiredSkillIds: z.array(z.number()).default([]),
});

type CreateProjectFormData = z.infer<typeof createProjectSchema>;

export default function CreateProjectPage() {
    const navigate = useNavigate();
    const { mutate: createProject, isPending } = useCreateProject();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateProjectFormData>({
        resolver: zodResolver(createProjectSchema),
        defaultValues: {
            budget: 50,
            requiredSkillIds: [],
        }
    });

    const onSubmit = (data: CreateProjectFormData) => {
        console.log('📝 [CreateProjectPage] Form Submitted', data);
        createProject(data);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Publicar Proyecto</h1>
                    <p className="text-slate-500">Completa los detalles para atraer a los mejores profesionales.</p>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <Card className="rounded-[2.5rem] border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-primary/5 overflow-hidden">
                    <CardContent className="p-8 md:p-12">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label className="text-slate-700 dark:text-slate-300 font-bold ml-1">Título del Proyecto</Label>
                                    <div className="relative group">
                                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            placeholder="Ej: Desarrollo de App Móvil con React Native"
                                            className="h-14 pl-12 rounded-2xl bg-slate-50 border-slate-200 focus:ring-4 focus:ring-primary/10 transition-all text-lg font-medium"
                                            {...register('title')}
                                        />
                                    </div>
                                    {errors.title && <p className="text-xs text-destructive ml-2 font-medium">{errors.title.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-700 dark:text-slate-300 font-bold ml-1">Descripción Detallada</Label>
                                    <div className="relative group">
                                        <List className="absolute left-4 top-5 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                        <textarea
                                            placeholder="Explica los objetivos, entregables y requisitos del proyecto..."
                                            className="w-full min-h-[200px] pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none text-slate-900"
                                            {...register('description')}
                                        />
                                    </div>
                                    {errors.description && <p className="text-xs text-destructive ml-2 font-medium">{errors.description.message}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <Label className="text-slate-700 dark:text-slate-300 font-bold ml-1">Presupuesto (USD)</Label>
                                        <div className="relative group">
                                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                            <Input
                                                type="number"
                                                placeholder="50"
                                                className="h-14 pl-12 rounded-2xl bg-slate-50 border-slate-200 focus:ring-4 focus:ring-primary/10 transition-all text-lg font-bold"
                                                {...register('budget', { valueAsNumber: true })}
                                            />
                                        </div>
                                        {errors.budget && <p className="text-xs text-destructive ml-2 font-medium">{errors.budget.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-slate-700 dark:text-slate-300 font-bold ml-1">Fecha Límite</Label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                                            <Input
                                                type="date"
                                                className="h-14 pl-12 rounded-2xl bg-slate-50 border-slate-200 focus:ring-4 focus:ring-primary/10 transition-all text-lg font-medium"
                                                {...register('deadlineDate')}
                                            />
                                        </div>
                                        {errors.deadlineDate && <p className="text-xs text-destructive ml-2 font-medium">{errors.deadlineDate.message}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex gap-4">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="flex-1 h-14 rounded-2xl font-bold text-slate-500"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isPending}
                                    className="flex-[2] h-14 rounded-2xl font-bold bg-primary hover:bg-primary-focus text-white shadow-xl shadow-primary/20 transition-all active:scale-[0.98]"
                                >
                                    {isPending ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Publicando...
                                        </>
                                    ) : (
                                        <>
                                            Publicar Proyecto
                                            <Rocket className="w-5 h-5 ml-2" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
