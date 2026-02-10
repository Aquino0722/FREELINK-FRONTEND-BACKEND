import { z } from 'zod';

export const createProjectSchema = z.object({
    title: z
        .string()
        .min(10, 'El título debe tener al menos 10 caracteres')
        .max(255, 'El título no puede exceder 255 caracteres'),

    description: z
        .string()
        .min(50, 'La descripción debe tener al menos 50 caracteres')
        .max(5000, 'La descripción no puede exceder 5000 caracteres'),

    budget: z
        .number()
        .min(1, 'El presupuesto debe ser mayor a 0')
        .max(1000000, 'El presupuesto es muy alto'),

    deadlineDate: z
        .string()
        .refine((date) => {
            const selectedDate = new Date(date);
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            return selectedDate >= tomorrow;
        }, 'La fecha límite debe ser al menos mañana'),

    requiredSkillIds: z
        .array(z.number())
        .min(1, 'Debes seleccionar al menos una habilidad')
        .max(10, 'No puedes seleccionar más de 10 habilidades'),
});

export const updateProjectSchema = createProjectSchema.partial();

export const projectFilterSchema = z.object({
    status: z.enum(['Publicado', 'En Proceso', 'Completado', 'Cancelado']).optional(),
    search: z.string().optional(),
    pageNumber: z.number().min(1).optional(),
    pageSize: z.number().min(1).max(100).optional(),
});

export type CreateProjectForm = z.infer<typeof createProjectSchema>;
export type UpdateProjectForm = z.infer<typeof updateProjectSchema>;
export type ProjectFilterForm = z.infer<typeof projectFilterSchema>;
