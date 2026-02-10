import { useState } from 'react';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { EditProfileForm } from '../components/EditProfileForm';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { ErrorDisplay } from '@/shared/components/feedback/ErrorDisplay';
import { Button, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { UpdateProfileRequest } from '@/shared/types/api.types';
import { User, Mail, Phone, MapPin, Calendar, Shield, CheckCircle2, Pencil, Camera, Globe, Lock as LockIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfilePage() {
    const [editMode, setEditMode] = useState(false);
    const { data: profile, isLoading, error, refetch } = useProfile();
    const updateProfile = useUpdateProfile();

    const handleUpdateProfile = async (data: UpdateProfileRequest) => {
        await updateProfile.mutateAsync(data);
        setEditMode(false);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="container mx-auto px-4 py-12">
                <ErrorDisplay
                    title="Error al cargar perfil"
                    message="No se pudo establecer conexión con el servidor para obtener tu información."
                    onRetry={refetch}
                />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-5xl">
            {/* Header section with cover & avatar simulation */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative mb-8 rounded-3xl overflow-hidden bg-gradient-to-r from-primary/10 via-blue-600/10 to-indigo-600/10 border border-slate-200 dark:border-slate-800 p-8 pt-12"
            >
                <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-3xl bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-950 shadow-xl overflow-hidden flex items-center justify-center">
                            {profile.profile.profilePictureUrl ? (
                                <img src={profile.profile.profilePictureUrl} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-16 h-16 text-slate-300" />
                            )}
                        </div>
                        <button className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-primary text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="text-center md:text-left flex-1">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {profile.profile.firstName} {profile.profile.lastName}
                            </h1>
                            {profile.isVerified && (
                                <Badge className="bg-blue-500/10 text-blue-600 border-none px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Verificado
                                </Badge>
                            )}
                            <Badge variant="outline" className="rounded-full px-3">
                                {profile.userType}
                            </Badge>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
                            {profile.profile.bio || "Diseñador y desarrollador apasionado por crear experiencias digitales únicas."}
                        </p>
                    </div>

                    <div className="flex gap-3">
                        {!editMode && (
                            <Button variant="outline" onClick={() => setEditMode(true)} className="rounded-xl border-slate-200 dark:border-slate-800">
                                <Pencil className="w-4 h-4 mr-2" />
                                Editar Perfil
                            </Button>
                        )}
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Lateral Column */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Card className="rounded-3xl border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-bottom pb-4">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Shield className="w-5 h-5 text-primary" />
                                    Cuenta
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 text-sm">Estado</span>
                                    <Badge className={profile.isActive ? "bg-green-500/10 text-green-600 border-none" : "bg-red-500/10 text-red-600 border-none"}>
                                        {profile.isActive ? 'Activo' : 'Inactivo'}
                                    </Badge>
                                </div>
                                <div className="flex justify-between items-center border-t border-slate-50 dark:border-slate-900 pt-4">
                                    <span className="text-slate-500 text-sm">Miembro desde</span>
                                    <span className="text-sm font-medium">{new Date(profile.createdAt).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</span>
                                </div>
                                <div className="flex justify-between items-center border-t border-slate-50 dark:border-slate-900 pt-4">
                                    <span className="text-slate-500 text-sm">Seguridad</span>
                                    <span className="text-xs text-green-600 font-medium bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded">Alta</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Card className="rounded-3xl border-slate-200 dark:border-slate-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">Enlaces Rápidos</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-600 hover:text-primary hover:bg-primary/5">
                                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mr-3">
                                        <LockIcon className="w-4 h-4" />
                                    </div>
                                    Cambiar Contraseña
                                </Button>
                                <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-600 hover:text-primary hover:bg-primary/5">
                                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mr-3">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    Verificación de ID
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence mode="wait">
                        {!editMode ? (
                            <motion.div
                                key="view"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="rounded-3xl border-slate-200 dark:border-slate-800 shadow-sm">
                                    <CardHeader className="flex flex-row items-center justify-between">
                                        <div>
                                            <CardTitle>Información Detallada</CardTitle>
                                            <CardDescription>Tus datos registrados en la plataforma</CardDescription>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="pt-2">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-4">
                                            <div className="flex items-start gap-4">
                                                <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
                                                    <Mail className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                                                    <p className="text-slate-900 dark:text-white font-medium">{profile.email}</p>
                                                    {profile.isVerified && <p className="text-[10px] text-green-600 font-bold mt-1">✓ VERIFICADO</p>}
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-4">
                                                <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-500">
                                                    <Phone className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Teléfono</p>
                                                    <p className="text-slate-900 dark:text-white font-medium">{profile.profile.phoneNumber || "No registrado"}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-4">
                                                <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-500">
                                                    <Globe className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Ubicación</p>
                                                    <p className="text-slate-900 dark:text-white font-medium">
                                                        {profile.profile.city ? `${profile.profile.city}, ${profile.profile.country}` : "Global"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-4">
                                                <div className="p-2.5 rounded-2xl bg-violet-500/10 text-violet-500">
                                                    <Calendar className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Zona Horaria</p>
                                                    <p className="text-slate-900 dark:text-white font-medium">UTC -5 (Colombia)</p>
                                                </div>
                                            </div>
                                        </div>

                                        {profile.profile.address && (
                                            <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-900 flex items-start gap-4">
                                                <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                                                    <MapPin className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Dirección de Residencia</p>
                                                    <p className="text-slate-900 dark:text-white font-medium">{profile.profile.address}, {profile.profile.zipCode}</p>
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="edit"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <EditProfileForm
                                    initialData={profile.profile}
                                    onSubmit={handleUpdateProfile}
                                    isLoading={updateProfile.isPending}
                                    onCancel={() => setEditMode(false)}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
