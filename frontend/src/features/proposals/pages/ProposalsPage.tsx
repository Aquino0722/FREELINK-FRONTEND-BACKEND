import { motion } from 'framer-motion';
import { FileText, Inbox, Plus } from 'lucide-react';
import { Button } from '@/shared/components/ui';

export default function ProposalsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Mis Propuestas</h1>
                    <p className="text-slate-500 dark:text-slate-400">Gestiona y haz seguimiento a tus ofertas enviadas.</p>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center min-h-[400px] rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-12 text-center"
            >
                <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
                    <Inbox className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No hay propuestas enviadas</h3>
                <p className="text-slate-500 max-w-sm mb-8">
                    Aún no has enviado ninguna propuesta. Empieza explorando proyectos que coincidan con tus habilidades.
                </p>
                <Button className="rounded-xl shadow-lg shadow-primary/20">
                    <Plus className="w-4 h-4 mr-2" />
                    Explorar Proyectos
                </Button>
            </motion.div>
        </div>
    );
}
