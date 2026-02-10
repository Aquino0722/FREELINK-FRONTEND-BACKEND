import { z } from 'zod';

export const updateProfileSchema = z.object({
    firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
    phoneNumber: z.string().min(10, 'El teléfono debe tener al menos 10 dígitos'),
    country: z.string().min(2, 'El país es requerido'),
    city: z.string().min(2, 'La ciudad es requerida'),
    address: z.string().optional(),
    zipCode: z.string().optional(),
    bio: z.string().max(500, 'La biografía no puede exceder 500 caracteres').optional(),
});

export const updateFreelancerProfileSchema = z.object({
    title: z.string().min(5, 'El título profesional debe tener al menos 5 caracteres').optional(),
    hourlyRate: z
        .number()
        .min(1, 'La tarifa por hora debe ser mayor a 0')
        .max(10000, 'La tarifa por hora es muy alta')
        .optional(),
    availabilityStatus: z
        .enum(['Disponible', 'Ocupado', 'No Disponible'] as const)
        .optional(),
    bio: z.string().max(1000, 'La biografía no puede exceder 1000 caracteres').optional(),
});

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(6, 'La contraseña actual es requerida'),
        newPassword: z.string().min(6, 'La nueva contraseña debe tener al menos 6 caracteres'),
        confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword'],
    });

export type UpdateProfileForm = z.infer<typeof updateProfileSchema>;
export type UpdateFreelancerProfileForm = z.infer<typeof updateFreelancerProfileSchema>;
export type ChangePasswordForm = z.infer<typeof changePasswordSchema>;
