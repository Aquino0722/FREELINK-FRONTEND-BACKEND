import { motion } from 'framer-motion';
import { DollarSign, ArrowUpRight, ArrowDownLeft, History, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/shared/components/ui';

export default function PaymentsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Cartera y Pagos</h1>
                <p className="text-slate-500 dark:text-slate-400">Controla tus ingresos, depósitos en garantía y retiros.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="rounded-3xl border-slate-200 dark:border-slate-800 bg-gradient-to-br from-primary to-primary-focus text-white">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium opacity-80">Saldo Disponible</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">$0.00</div>
                        <p className="text-xs opacity-70 mt-1">Listo para retirar</p>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-slate-200 dark:border-slate-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">En Garantía (Escrow)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900 dark:text-white">$0.00</div>
                        <p className="text-xs text-slate-400 mt-1">Proyectos en curso</p>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-slate-200 dark:border-slate-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Total Ganado</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900 dark:text-white">$0.00</div>
                        <p className="text-xs text-slate-400 mt-1">Histórico de la cuenta</p>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <History className="w-5 h-5 text-primary" />
                        Transacciones Recientes
                    </h2>
                    <Button variant="outline" className="rounded-xl text-xs">Ver Todo</Button>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-12 text-center"
                >
                    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                        <Wallet className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-slate-500">No hay transacciones registradas aún.</p>
                </motion.div>
            </div>
        </div>
    );
}
