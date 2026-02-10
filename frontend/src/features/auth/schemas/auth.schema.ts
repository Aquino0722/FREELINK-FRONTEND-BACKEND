import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('Email inválido').min(1, 'El email es requerido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    email: z.string().email('Email inválido').min(1, 'El email es requerido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    firstName: z.string().min(1, 'El nombre es requerido'),
    lastName: z.string().min(1, 'El apellido es requerido'),
    phoneNumber: z.string().min(1, 'El teléfono es requerido'),
    country: z.string().min(1, 'El país es requerido'),
    city: z.string().min(1, 'La ciudad es requerida'),
    userType: z.enum(['Cliente', 'Freelancer'], {
        required_error: 'Debes seleccionar un tipo de usuario',
    }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
