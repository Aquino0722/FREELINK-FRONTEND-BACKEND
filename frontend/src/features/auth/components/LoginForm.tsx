import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { useLogin } from '../hooks/useAuth';
import { loginSchema, LoginFormData } from '../schemas/auth.schema';
import { APP_ROUTES } from '@/shared/utils/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Loader2, AlertCircle, ArrowRight } from 'lucide-react';

export function LoginForm() {
    const { mutate: login, isPending, error: loginError } = useLogin();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        login(data);
    };

    return (
        <div className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <AnimatePresence mode="wait">
                    {loginError && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 flex items-start gap-3 text-destructive text-sm"
                        >
                            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            <p>{(loginError as any).message || 'Credenciales inválidas'}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700 dark:text-slate-300 ml-1">
                        Correo Electrónico
                    </Label>
                    <div className="relative group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                            <Mail className="w-4 h-4" />
                        </div>
                        <Input
                            id="email"
                            type="email"
                            placeholder="nombre@ejemplo.com"
                            className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:ring-primary/20 transition-all"
                            {...register('email')}
                            disabled={isPending}
                        />
                    </div>
                    {errors.email && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xs text-destructive ml-1"
                        >
                            {errors.email.message}
                        </motion.p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between ml-1">
                        <Label htmlFor="password" title="Contraseña" className="text-slate-700 dark:text-slate-300">
                            Contraseña
                        </Label>
                        <Link
                            to="/forgot-password"
                            className="text-xs text-primary hover:underline font-medium"
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>
                    <div className="relative group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                            <Lock className="w-4 h-4" />
                        </div>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:ring-primary/20 transition-all"
                            {...register('password')}
                            disabled={isPending}
                        />
                    </div>
                    {errors.password && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xs text-destructive ml-1"
                        >
                            {errors.password.message}
                        </motion.p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full h-12 rounded-xl text-base font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/20"
                    disabled={isPending}
                >
                    {isPending ? (
                        <span className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Ingresando...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            Iniciar Sesión
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    )}
                </Button>

                <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-slate-200 dark:border-slate-800"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-transparent px-2 text-slate-500 dark:text-slate-400">O continúa con</span>
                    </div>
                </div>

                <div className="text-center text-sm text-slate-600 dark:text-slate-400">
                    ¿No tienes una cuenta?{' '}
                    <Link to={APP_ROUTES.REGISTER} className="text-primary hover:underline font-bold">
                        Regístrate gratis
                    </Link>
                </div>
            </form>
        </div>
    );
}
