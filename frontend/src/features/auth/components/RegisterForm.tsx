import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { useRegister } from '../hooks/useAuth';
import { registerSchema, RegisterFormData } from '../schemas/auth.schema';
import { APP_ROUTES } from '@/shared/utils/constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Phone, Globe, MapPin, Briefcase, UserRound, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/shared/utils';

export function RegisterForm() {
    const { mutate: registerUser, isPending, error: registerError } = useRegister();
    const [step, setStep] = useState(1);

    const {
        register,
        handleSubmit,
        watch,
        trigger,
        setValue,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            userType: 'Freelancer',
        },
    });

    const userType = watch('userType');

    const handleRoleSelect = (role: 'Cliente' | 'Freelancer') => {
        setValue('userType', role, { shouldValidate: true });
    };

    const onSubmit = (data: RegisterFormData) => {
        registerUser(data);
    };

    const nextStep = async () => {
        const fieldsToValidate = step === 1
            ? ['firstName', 'lastName', 'email', 'password']
            : ['phoneNumber', 'country', 'city'];

        const result = await trigger(fieldsToValidate as any);
        if (result) setStep(step + 1);
    };

    const prevStep = () => setStep(step - 1);

    return (
        <div className="p-8">
            <div className="flex justify-center mb-8">
                <div className="flex items-center gap-2">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center">
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300",
                                step === s
                                    ? "bg-primary text-white scale-110 shadow-lg shadow-primary/30"
                                    : step > s
                                        ? "bg-primary/20 text-primary"
                                        : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                            )}>
                                {step > s ? "✓" : s}
                            </div>
                            {s < 3 && (
                                <div className={cn(
                                    "w-10 h-0.5 mx-1 rounded-full bg-slate-100 dark:bg-slate-800",
                                    step > s && "bg-primary/20"
                                )} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <AnimatePresence mode="wait">
                    {registerError && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 flex items-start gap-3 text-destructive text-sm mb-4"
                        >
                            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            <p>{(registerError as any).message || 'Error al completar el registro'}</p>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-5"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="ml-1 text-slate-700 dark:text-slate-300">Nombre</Label>
                                    <div className="relative group">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            placeholder="John"
                                            className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                            {...register('firstName')}
                                        />
                                    </div>
                                    {errors.firstName && <p className="text-xs text-destructive ml-1">{errors.firstName.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label className="ml-1 text-slate-700 dark:text-slate-300">Apellido</Label>
                                    <div className="relative group">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                        <Input
                                            placeholder="Doe"
                                            className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                            {...register('lastName')}
                                        />
                                    </div>
                                    {errors.lastName && <p className="text-xs text-destructive ml-1">{errors.lastName.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="ml-1 text-slate-700 dark:text-slate-300">Correo Electrónico</Label>
                                <div className="relative group">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        type="email"
                                        placeholder="correo@ejemplo.com"
                                        className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                        {...register('email')}
                                    />
                                </div>
                                {errors.email && <p className="text-xs text-destructive ml-1">{errors.email.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label className="ml-1 text-slate-700 dark:text-slate-300">Contraseña</Label>
                                <div className="relative group">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        type="password"
                                        placeholder="••••••••"
                                        className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                        {...register('password')}
                                    />
                                </div>
                                {errors.password && <p className="text-xs text-destructive ml-1">{errors.password.message}</p>}
                            </div>

                            <Button type="button" onClick={nextStep} className="w-full h-12 rounded-xl font-bold mt-4 shadow-lg shadow-primary/20">
                                Siguiente paso
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-5"
                        >
                            <div className="space-y-2">
                                <Label className="ml-1 text-slate-700 dark:text-slate-300">Teléfono</Label>
                                <div className="relative group">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        placeholder="+57 300 000 0000"
                                        className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                        {...register('phoneNumber')}
                                    />
                                </div>
                                {errors.phoneNumber && <p className="text-xs text-destructive ml-1">{errors.phoneNumber.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label className="ml-1 text-slate-700 dark:text-slate-300">País</Label>
                                <div className="relative group">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        placeholder="Tu país"
                                        className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                        {...register('country')}
                                    />
                                </div>
                                {errors.country && <p className="text-xs text-destructive ml-1">{errors.country.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label className="ml-1 text-slate-700 dark:text-slate-300">Ciudad</Label>
                                <div className="relative group">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                    <Input
                                        placeholder="Tu ciudad"
                                        className="pl-10 h-12 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                                        {...register('city')}
                                    />
                                </div>
                                {errors.city && <p className="text-xs text-destructive ml-1">{errors.city.message}</p>}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12 rounded-xl font-bold">
                                    Atrás
                                </Button>
                                <Button type="button" onClick={nextStep} className="flex-[2] h-12 rounded-xl font-bold shadow-lg shadow-primary/20">
                                    Casi listo
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="text-center mb-6">
                                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">¿Qué tipo de usuario eres?</h3>
                                <p className="text-sm text-slate-500">Podrás realizar diferentes actividades según tu rol</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div
                                    onClick={() => handleRoleSelect('Freelancer')}
                                    className={cn(
                                        "relative p-6 rounded-2xl border-2 transition-all cursor-pointer group",
                                        userType === 'Freelancer'
                                            ? "border-primary bg-primary/5 ring-4 ring-primary/5"
                                            : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                                    )}
                                >
                                    <div className={cn(
                                        "w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-colors",
                                        userType === 'Freelancer' ? "bg-primary text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-slate-200"
                                    )}>
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-bold mb-1">Freelancer</h4>
                                    <p className="text-xs text-slate-500">Quiero trabajar en proyectos</p>
                                    <input type="radio" {...register('userType')} value="Freelancer" className="hidden" />
                                </div>

                                <div
                                    onClick={() => handleRoleSelect('Cliente')}
                                    className={cn(
                                        "relative p-6 rounded-2xl border-2 transition-all cursor-pointer group",
                                        userType === 'Cliente'
                                            ? "border-primary bg-primary/5 ring-4 ring-primary/5"
                                            : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700"
                                    )}
                                >
                                    <div className={cn(
                                        "w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-colors",
                                        userType === 'Cliente' ? "bg-primary text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-slate-200"
                                    )}>
                                        <UserRound className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-bold mb-1">Cliente</h4>
                                    <p className="text-xs text-slate-500">Quiero contratar profesionales</p>
                                    <input type="radio" {...register('userType')} value="Cliente" className="hidden" />
                                </div>
                            </div>

                            {errors.userType && <p className="text-xs text-destructive text-center">{errors.userType.message}</p>}

                            <div className="flex gap-3 pt-6">
                                <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12 rounded-xl font-bold">
                                    Atrás
                                </Button>
                                <Button type="submit" disabled={isPending} className="flex-[2] h-12 rounded-xl font-bold shadow-lg shadow-primary/30">
                                    {isPending ? (
                                        <span className="flex items-center gap-2">
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Creando cuenta...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Completar Registro
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="pt-4 text-center text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 mt-6">
                    ¿Ya tienes una cuenta?{' '}
                    <Link to={APP_ROUTES.LOGIN} className="text-primary hover:underline font-bold">
                        Inicia sesión
                    </Link>
                </div>
            </form>
        </div>
    );
}
