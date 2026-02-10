import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth, useLogout } from '@/features/auth/hooks/useAuth';
import { Button } from '@/shared/components/ui/button';
import { LogOut, Home, Briefcase, FileText, DollarSign, User, ChevronRight, Bell, Search } from 'lucide-react';
import { APP_ROUTES } from '@/shared/utils/constants';
import { motion } from 'framer-motion';
import { cn } from '@/shared/utils';

export function DashboardLayout() {
    const { user } = useAuth();
    const { logout } = useLogout();
    const location = useLocation();

    const getNavLinks = () => {
        if (user?.userType === 'Cliente') {
            return [
                { to: APP_ROUTES.CLIENT.DASHBOARD, label: 'Inicio', icon: Home },
                { to: APP_ROUTES.CLIENT.PROJECTS, label: 'Mis Proyectos', icon: Briefcase },
                { to: APP_ROUTES.PAYMENTS, label: 'Pagos y Facturas', icon: DollarSign },
                { to: APP_ROUTES.PROFILE, label: 'Mi Perfil', icon: User },
            ];
        } else if (user?.userType === 'Freelancer') {
            return [
                { to: APP_ROUTES.FREELANCER.DASHBOARD, label: 'Inicio', icon: Home },
                { to: APP_ROUTES.FREELANCER.BROWSE_PROJECTS, label: 'Explorar Proyectos', icon: Briefcase },
                { to: APP_ROUTES.FREELANCER.MY_PROPOSALS, label: 'Propuestas', icon: FileText },
                { to: APP_ROUTES.PAYMENTS, label: 'Cartera', icon: DollarSign },
                { to: APP_ROUTES.PROFILE, label: 'Mi Perfil', icon: User },
            ];
        } else {
            return [
                { to: APP_ROUTES.ADMIN.DASHBOARD, label: 'Dashboard', icon: Home },
                { to: APP_ROUTES.ADMIN.USERS, label: 'Usuarios', icon: User },
                { to: APP_ROUTES.ADMIN.PROJECTS, label: 'Proyectos', icon: Briefcase },
            ];
        }
    };

    const navLinks = getNavLinks();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
            {/* Header */}
            <header className="sticky top-0 z-40 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl">
                <div className="max-w-[1600px] mx-auto flex h-16 items-center justify-between px-6">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                                <span className="text-white font-black text-sm italic">F</span>
                            </div>
                            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                                FreeLink
                            </span>
                        </Link>

                        <div className="hidden md:flex relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Buscar..."
                                className="pl-10 pr-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border-none text-sm focus:ring-2 focus:ring-primary/20 w-64 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="rounded-full relative text-slate-500">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900"></span>
                        </Button>

                        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>

                        <div className="flex items-center gap-3 pl-2">
                            <div className="hidden lg:block text-right">
                                <p className="text-sm font-bold text-slate-900 dark:text-white capitalize leading-tight">
                                    {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.email.split('@')[0]}
                                </p>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                    {user?.userType}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-focus p-[2px]">
                                <div className="w-full h-full rounded-[10px] bg-white dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                                    <User className="w-6 h-6 text-slate-400" />
                                </div>
                            </div>
                            <Button onClick={logout} variant="ghost" size="icon" className="rounded-full text-slate-400 hover:text-destructive hover:bg-destructive/5">
                                <LogOut className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-[1600px] mx-auto w-full flex flex-grow h-[calc(110vh-64px)] overflow-hidden">
                {/* Sidebar */}
                <aside className="hidden lg:flex flex-col w-72 bg-white/50 dark:bg-slate-900/50 border-r border-slate-200/50 dark:border-slate-800/50 p-6 overflow-y-auto">
                    <div className="space-y-1.5">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-3 mb-4">Menú Principal</p>
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.to;
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={cn(
                                        "group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200",
                                        isActive
                                            ? "bg-primary text-white shadow-lg shadow-primary/25 translate-x-1"
                                            : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-primary dark:hover:text-white"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <link.icon className={cn("h-5 w-5 transition-transform duration-300", !isActive && "group-hover:scale-110")} />
                                        <span>{link.label}</span>
                                    </div>
                                    {isActive && (
                                        <motion.div layoutId="activeInd" className="w-1.5 h-1.5 rounded-full bg-white/50" />
                                    )}
                                    {!isActive && (
                                        <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-slate-300" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-auto pt-6">
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-primary/20 dark:to-primary/5 rounded-3xl p-5 relative overflow-hidden group">
                            <div className="relative z-10">
                                <p className="text-white dark:text-primary font-bold text-sm mb-1">Centro de Ayuda</p>
                                <p className="text-slate-400 text-xs mb-4">¿Necesitas ayuda con algo?</p>
                                <Button className="w-full h-9 rounded-xl text-xs bg-white text-slate-900 hover:bg-slate-100 dark:bg-primary dark:text-white">
                                    Contactar Soporte
                                </Button>
                            </div>
                            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50 scroll-smooth">
                    <div className="p-8 pb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            <Outlet />
                        </motion.div>
                    </div>
                </main>
            </div>
        </div>
    );
}
