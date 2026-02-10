import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

export function AuthLayout() {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ duration: 2 }}
                    className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px]"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[100px]"
                />
                <div className="absolute inset-0 bg-grid opacity-[0.03] dark:bg-grid-dark dark:opacity-[0.1]" />
            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[440px]"
            >
                <div className="mb-8 text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 mb-4"
                    >
                        <span className="text-2xl font-bold italic">FL</span>
                    </motion.div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Free<span className="text-primary">Link</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        La plataforma premium para freelancers de élite
                    </p>
                </div>

                <div className="glass dark:glass-dark rounded-3xl p-1 shadow-2xl backdrop-blur-xl">
                    <Outlet />
                </div>

                <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    &copy; {new Date().getFullYear()} FreeLink. Todos los derechos reservados.
                </p>
            </motion.div>
        </div>
    );
}
