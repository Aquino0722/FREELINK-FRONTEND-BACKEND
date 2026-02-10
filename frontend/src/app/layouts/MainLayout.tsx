import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/shared/components/ui/button';
import { APP_ROUTES } from '@/shared/utils/constants';

export function MainLayout() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl"
            >
                <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6 lg:px-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                            <span className="text-white font-black text-xl italic">F</span>
                        </div>
                        <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                            FreeLink
                        </span>
                    </Link>

                    <nav className="flex items-center gap-6">
                        <Link
                            to={APP_ROUTES.LOGIN}
                            className="text-sm font-semibold text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors"
                        >
                            Iniciar Sesión
                        </Link>
                        <Button asChild className="rounded-xl px-6 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                            <Link to={APP_ROUTES.REGISTER}>
                                Unirse Gratis
                            </Link>
                        </Button>
                    </nav>
                </div>
            </motion.header>

            <main className="flex-grow">
                <Outlet />
            </main>

            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center gap-6">
                    <div className="flex items-center gap-2 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
                        <div className="w-8 h-8 bg-slate-400 dark:bg-slate-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">F</span>
                        </div>
                        <span className="text-xl font-bold">FreeLink</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm text-center">
                        La plataforma líder en Latinoamérica para conectar el mejor talento profesional con proyectos innovadores.
                    </p>
                    <div className="text-sm text-slate-400 dark:text-slate-600">
                        © 2026 FreeLink Global Inc. Todos los derechos reservados.
                    </div>
                </div>
            </footer>
        </div>
    );
}
