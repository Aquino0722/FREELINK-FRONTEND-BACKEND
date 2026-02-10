import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import {
    updateProfileSchema,
    type UpdateProfileForm,
} from '../schemas/profile.schema';
import { UpdateProfileRequest } from '@/shared/types/api.types';
import { motion } from 'framer-motion';
import { User, Phone, Globe, MapPin, AlignLeft, X, Save } from 'lucide-react';

interface EditProfileFormProps {
    initialData: UpdateProfileRequest;
    onSubmit: (data: UpdateProfileRequest) => void;
    isLoading?: boolean;
    onCancel?: () => void;
}

export function EditProfileForm({ initialData, onSubmit, isLoading, onCancel }: EditProfileFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isDirty },
    } = useForm<UpdateProfileForm>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: initialData,
    });

    return (
        <Card className="rounded-3xl border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 pb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-xl">Editar Perfil</CardTitle>
                        <CardDescription>Actualiza tu información de contacto y ubicación</CardDescription>
                    </div>
                    {onCancel && (
                        <Button variant="ghost" size="icon" onClick={onCancel} className="rounded-full">
                            <X className="w-5 h-5" />
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent className="pt-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nombre */}
                        <div className="space-y-2">
                            <Label htmlFor="firstName" className="ml-1 text-slate-600">Nombre</Label>
                            <div className="relative group">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                <Input
                                    id="firstName"
                                    className="pl-10 h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                    {...register('firstName')}
                                    placeholder="Tu nombre"
                                />
                            </div>
                            {errors.firstName && (
                                <p className="text-xs text-destructive ml-1">{errors.firstName.message}</p>
                            )}
                        </div>

                        {/* Apellido */}
                        <div className="space-y-2">
                            <Label htmlFor="lastName" className="ml-1 text-slate-600">Apellido</Label>
                            <div className="relative group">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                <Input
                                    id="lastName"
                                    className="pl-10 h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                    {...register('lastName')}
                                    placeholder="Tu apellido"
                                />
                            </div>
                            {errors.lastName && (
                                <p className="text-xs text-destructive ml-1">{errors.lastName.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Teléfono */}
                    <div className="space-y-2">
                        <Label htmlFor="phoneNumber" className="ml-1 text-slate-600">Teléfono</Label>
                        <div className="relative group">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                            <Input
                                id="phoneNumber"
                                className="pl-10 h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                {...register('phoneNumber')}
                                placeholder="+1234567890"
                            />
                        </div>
                        {errors.phoneNumber && (
                            <p className="text-xs text-destructive ml-1">{errors.phoneNumber.message}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* País */}
                        <div className="space-y-2">
                            <Label htmlFor="country" className="ml-1 text-slate-600">País</Label>
                            <div className="relative group">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                <Input
                                    id="country"
                                    className="pl-10 h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                    {...register('country')}
                                    placeholder="Tu país"
                                />
                            </div>
                            {errors.country && (
                                <p className="text-xs text-destructive ml-1">{errors.country.message}</p>
                            )}
                        </div>

                        {/* Ciudad */}
                        <div className="space-y-2">
                            <Label htmlFor="city" className="ml-1 text-slate-600">Ciudad</Label>
                            <div className="relative group">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                                <Input
                                    id="city"
                                    className="pl-10 h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                    {...register('city')}
                                    placeholder="Tu ciudad"
                                />
                            </div>
                            {errors.city && (
                                <p className="text-xs text-destructive ml-1">{errors.city.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Dirección */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="address" className="ml-1 text-slate-600">Dirección (Opcional)</Label>
                            <Input
                                id="address"
                                className="h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                {...register('address')}
                                placeholder="Tu dirección"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="zipCode" className="ml-1 text-slate-600">Código Postal (Opcional)</Label>
                            <Input
                                id="zipCode"
                                className="h-11 rounded-xl bg-slate-50/50 border-slate-200 focus:ring-primary/20"
                                {...register('zipCode')}
                                placeholder="12345"
                            />
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <Label htmlFor="bio" className="ml-1 text-slate-600 flex items-center gap-2">
                            <AlignLeft className="w-4 h-4" />
                            Biografía (Opcional)
                        </Label>
                        <textarea
                            id="bio"
                            {...register('bio')}
                            rows={4}
                            className="flex w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                            placeholder="Cuéntanos sobre ti..."
                        />
                        {errors.bio && <p className="text-xs text-destructive ml-1">{errors.bio.message}</p>}
                    </div>

                    <div className="flex gap-3 justify-end pt-4">
                        <Button type="button" variant="outline" onClick={onCancel} className="rounded-xl px-6 h-11">
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={!isDirty || isLoading} className="rounded-xl px-8 h-11 shadow-lg shadow-primary/20">
                            {isLoading ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                                    <X className="w-4 h-4" />
                                </motion.div>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Save className="w-4 h-4" />
                                    Guardar Cambios
                                </span>
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
