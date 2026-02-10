# 🚀 FreeLink Frontend

Marketplace profesional para conectar clientes con freelancers. Frontend construido con React 18, TypeScript, y arquitectura Feature-Based + Domain-Driven.

## 📋 Stack Tecnológico

- **Framework**: React 18
- **Language**: TypeScript 5
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: 
  - Zustand (estado global)
  - TanStack React Query (server state)
- **Forms**: React Hook Form +Zod
- **HTTP Client**: Axios
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 🏗️ Arquitectura

```
src/
├── app/                    # Application Core
│   ├── layouts/            # Layouts (Main, Auth, Dashboard)
│   ├── router/             # Routing configuration
│   └── App.tsx
│
├── features/               # Feature Modules (Domain-Driven)
│   ├── auth/               # Autenticación
│   ├── projects/           # Gestión de proyectos
│   ├── proposals/          # Propuestas
│   ├── contracts/          # Contratos
│   ├── payments/           # Pagos y escrow
│   ├── deliverables/       # Entregables
│   ├── messaging/          # Mensajería
│   ├── users/              # Usuarios
│   ├── freelancers/        # Perfil freelancer
│   ├── reviews/            # Reviews
│   ├── admin/              # Panel admin
│   ├── support/            # Soporte
│   └── analytics/          # Analytics
│
├── shared/                 # Shared Resources
│   ├── components/         # Componentes reutilizables
│   │   ├── ui/             # Components shadcn/ui
│   │   └── feedback/       # Spinner, EmptyState, ErrorDisplay
│   ├── hooks/              # Custom hooks globales
│   ├── services/           # API client y servicios
│   ├── store/              # Zustand stores
│   ├── types/              # TypeScript types
│   ├── utils/              # Utilidades
│   └── config/             # Configuración
│
├── assets/                 # Archivos estáticos
└── styles/                 # Estilos globales
```

## 📦 Instalación

### Prerrequisitos

- Node.js >= 18
- npm o pnpm

### Pasos

1. **Instalar dependencias**:
   ```bash
   cd frontend
   npm install
   ```

2. **Configurar variables de entorno**:
   ```bash
   # El archivo .env ya está creado con valores default
   # Editar si es necesario:
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:3000`

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo

# Build
npm run build            # Compilar para producción
npm run preview          # Preview del build de producción

# Calidad de Código
npm run lint             # Ejecutar ESLint
npm run lint:fix         # Auto-fix con ESLint
npm run format           # Formatear código con Prettier
npm run format:check     # Verificar formato
npm run type-check       # Verificar tipos TypeScript

# Testing
npm run test             # Ejecutar tests
npm run test:watch       # Tests en watch mode
npm run test:coverage    # Coverage report
```

## 🔐 Autenticación y Roles

### Sistema de JWT

El frontend almacena el JWT en `localStorage` y lo inyecta automáticamente en cada request mediante interceptors de Axios.

**Duración del token**: 8 horas  
**Auto-logout**: Al expirar el token o recibir error 401

### Roles

1. **Cliente**: Publica proyectos, revisa propuestas, firma contratos, deposita fondos
2. **Freelancer**: Busca proyectos, envía propuestas, trabaja en proyectos, recibe pagos
3. **Administrador**: Gestiona usuarios, modera contenido, administra plataforma

### Protected Routes

```tsx
// Ejemplo de ruta protegida por rol
<ProtectedRoute allowedRoles={['Cliente']}>
  <ClientDashboard />
</ProtectedRoute>
```

## 📡 Gestión de Estado

### Estado Global (Zustand)

- **AuthStore**: Usuario, token, autenticación
- Persistencia automática en localStorage

```tsx
// Uso
import { useAuthStore } from '@/shared/store/authStore';

const { user, isAuthenticated } = useAuthStore();
```

### Server State (React Query)

- Cache automático
- Revalidación inteligente
- Optimistic updates
- Invalidación de queries

```tsx
// Ejemplo
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/shared/utils/constants';

const { data, isLoading } = useQuery({
  queryKey: QUERY_KEYS.PROJECTS.ALL,
  queryFn: () => projectService.getAll(),
});
```

## 🎨 Componentes UI

### shadcn/ui

Los componentes UI base están en `src/shared/components/ui/`:

- `Button`: Botones con variants (default, destructive, outline, ghost, link)
- `Input`: Inputs con estilos consistentes
- `Label`: Labels para formularios
- `Card`: Cards con Header, Title, Description, Content, Footer

### Feedback Components

- `Spinner`: Indicador de carga
- `EmptyState`: Cuando no hay datos
- `ErrorDisplay`: Mostrar errores con retry

## 🔌 API Client

Cliente Axios centralizado con:

- Inyección automática de JWT
- Interceptors para request/response
- Manejo de errores HTTP
- Type-safe methods
- Upload/Download de archivos

```tsx
import apiClient from '@/shared/services/api/apiClient';

// GET request
const projects = await apiClient.get<ProjectDto[]>('/projects');

// POST request
const newProject = await apiClient.post<ProjectDto>('/projects', data);

// Upload de archivos
const result = await apiClient.upload<UploadResponse>(
  '/deliverables/upload',
  formData,
  (progress) => console.log(progress)
);
```

## 📝 Formularios

### React Hook Form + Zod

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // ...
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
    </form>
  );
}
```

## 🗂️ Estructura de Features

Cada feature sigue esta estructura:

```
features/[feature-name]/
├── components/         # Componentes específicos del feature
├── hooks/              # Hooks personalizados
├── services/           # API calls
├── schemas/            # Esquemas Zod
├── types/              # Types específicos
├── utils/              # Utilidades del feature
└── index.ts            # Public API
```

## 🚦 Estado del Proyecto

### ✅ Completado

- ✅ Setup base del proyecto (Vite + React + TypeScript)
- ✅ Configuración de Tailwind CSS + shadcn/ui
- ✅ Cliente API (Axios) con interceptors
- ✅ React Query configuration
- ✅ Zustand store para autenticación
- ✅ Sistema de routing con guards por rol
- ✅ Layouts (Main, Auth, Dashboard)
- ✅ Componentes UI base (Button, Input, Card, Label)
- ✅ Componentes de feedback (Spinner, EmptyState, ErrorDisplay)
- ✅ Feature Auth (Login, hooks, services)
- ✅ Tipos TypeScript completos (mapeo del backend)
- ✅ Constantes centralizadas
- ✅ Utilidades (formatters, validators, helpers)
- ✅ Protected Routes y Public Routes
- ✅ Sistema de notificaciones (Toast)

### 🚧 Por Implementar (Next Steps)

Los siguientes módulos tienen la estructura base pero requieren implementación completa:

1. **RegisterForm Component** - Formulario de registro con wizard multi-step
2. **Projects Feature**: 
   - Service (`projectService.ts`)
   - Hooks (`useProjects`, `useCreateProject`, `useUpdateProject`)
   - Components (ProjectCard, ProjectForm, ProjectList, ProjectDetail)
   - Páginas (ClientProjects, BrowseProjects, ProjectDashboard)

3. **Proposals Feature**:
   - Service (`proposalService.ts`)
   - Hooks (`useProposals`, `useCreateProposal`, `useAcceptProposal`)
   - Components (ProposalCard, ProposalForm, ProposalList, CostBreakdown, Timeline)
   - Wizard multi-step para crear propuesta

4. **Contracts Feature**:
   - Service (`contractService.ts`)
   - Hooks (`useContracts`, `useSignContract`)
   - Components (ContractViewer, SignatureComponent)
   - PDF viewer/download

5. **Payments Feature**:
   - Service (`paymentService.ts`)
   - Hooks (`useDeposit`, `useWithdraw`, `useBalance`)
   - Components (EscrowDashboard, TransactionHistory, WithdrawalForm)

6. **Deliverables Feature**:
   - Service (`deliverableService.ts`)
   - Hooks (`useUploadDeliverable`, `useApproveDeliverable`)
   - Components (FileUploader, DeliverableCard)
   - Drag & drop con react-dropzone

7. **Messaging Feature**:
   - Service (`messageService.ts`)
   - Components (ChatWindow, MessageList, MessageInput)

8. **Users/Profile Feature**:
   - Service (`userService.ts`)
   - Components (ProfileForm, AvatarUpload)

9. **Freelancers Feature**:
   - Service (`freelancerService.ts`)
   - Components (PortfolioManager, SkillsManager)

10. **Reviews Feature**:
    - Service (`reviewService.ts`)
    - Components (ReviewCard, ReviewForm, RatingDisplay)

11. **Admin Feature**:
    - Service (`adminService.ts`)
    - Pages (UserManagement, ProjectModeration, Analytics)

12. **Support Feature**:
    - Service (`supportService.ts`)
    - Components (TicketForm, TicketList)

## 📚 Guía de Implementación de Features

Para cada feature pendiente, sigue este template:

### 1. Crear Service

```tsx
// src/features/[feature]/services/[feature]Service.ts
import apiClient from '@/shared/services/api/apiClient';
import { API_ROUTES } from '@/shared/utils/constants';

class FeatureService {
  async getAll() {
    return apiClient.get('/endpoint');
  }

  async getById(id: number) {
    return apiClient.get(`/endpoint/${id}`);
  }

  async create(data: any) {
    return apiClient.post('/endpoint', data);
  }

  async update(id: number, data: any) {
    return apiClient.put(`/endpoint/${id}`, data);
  }

  async delete(id: number) {
    return apiClient.delete(`/endpoint/${id}`);
  }
}

export const featureService = new FeatureService();
```

### 2. Crear Hooks

```tsx
// src/features/[feature]/hooks/useFeature.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { featureService } from '../services/featureService';
import { QUERY_KEYS } from '@/shared/utils/constants';
import toast from 'react-hot-toast';

export function useFeatures() {
  return useQuery({
    queryKey: QUERY_KEYS.FEATURE.ALL,
    queryFn: () => featureService.getAll(),
  });
}

export function useCreateFeature() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => featureService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.FEATURE.ALL });
      toast.success('Creado exitosamente');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Error al crear');
    },
  });
}
```

### 3. Crear Schemas (Zod)

```tsx
// src/features/[feature]/schemas/[feature].schema.ts
import { z } from 'zod';

export const featureSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  description: z.string().min(1, 'La descripción es requerida'),
  // ... más campos
});

export type FeatureFormData = z.infer<typeof featureSchema>;
```

### 4. Crear Components

```tsx
// src/features/[feature]/components/FeatureForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { useCreateFeature } from '../hooks/useFeature';
import { featureSchema, FeatureFormData } from '../schemas/feature.schema';

export function FeatureForm() {
  const { mutate, isPending } = useCreateFeature();
  const { register, handleSubmit, formState: { errors } } = useForm<FeatureFormData>({
    resolver: zodResolver(featureSchema),
  });

  const onSubmit = (data: FeatureFormData) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Guardando...' : 'Guardar'}
      </Button>
    </form>
  );
}
```

## 🎯 Convenciones de Código

### Naming

- **Files**: PascalCase para componentes (`LoginForm.tsx`), camelCase para utils (`formatters.ts`)
- **Components**: PascalCase (`function LoginForm()`)
- **Hooks**: camelCase con prefijo `use` (`useAuth`, `useProjects`)
- **Constants**: UPPER_SNAKE_CASE (`API_ROUTES`, `USER_ROLES`)

### Imports

Usar path aliases:
```tsx
import { Button } from '@/shared/components/ui/button';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { formatDate } from '@/shared/utils/formatters';
```

### TypeScript

- **Avoid `any`**: Usar tipos específicos siempre
- **Export types/interfaces**: Desde archivos `.types.ts`
- **Use type inference**: Dejar que TypeScript infiera cuando es obvio

## 🔍 Testing

### Unit Tests (Vitest)

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

### Testing Guidelines

- Testear lógica de negocio en hooks
- Testear validaciones en schemas
- Testear utilidades (formatters, validators)
- Testear componentes críticos (formularios, guards)

## 🚀 Deployment

### Build para Producción

```bash
npm run build
```

El build se generará en `dist/` listo para desplegar en:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Cualquier hosting estático

### Variables de Entorno en Producción

Asegurarse de configurar:
```
VITE_API_BASE_URL=https://api.freelink.com/api
VITE_APP_ENV=production
```

## 📖 Recursos

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)

## 🤝 Contribución

1. Crear feature branch: `git checkout -b feature/nueva-funcionalidad`
2. Commit changes: `git commit -m "feat: descripción"`
3. Push: `git push origin feature/nueva-funcionalidad`
4. Crear Pull Request

### Commit Convention

- `feat:` Nueva funcionalidad
- `fix:` Bug fix
- `docs:` Documentación
- `style:` Formato, sin cambios de código
- `refactor:` Refactorización
- `test:` Tests
- `chore:` Mantenimiento

## 📝 Notas Finales

Este proyecto está diseñado para ser:

- ✅ **Modular**: Features independientes
- ✅ **Escalable**: Arquitectura que crece sin acoplamiento
- ✅ **Type-Safe**: TypeScript estricto
- ✅ **Testeable**: Separación de responsabilidades
- ✅ **Mantenible**: Código limpio y documentado

**El código generado es production-ready** en términos de arquitectura. Las features pendientes siguen el mismo patrón y pueden implementarse incrementalmente.

---

**¿Preguntas? Revisar los archivos existentes como referencia para implementar las features restantes.**
