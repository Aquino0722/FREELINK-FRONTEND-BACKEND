# 🏗️ PLAN DE ARQUITECTURA FRONTEND - FREELINK PLATFORM

**Documento Técnico Estratégico**  
**Versión:** 1.0  
**Fecha:** 2026-02-05  
**Target Stack:** React 18+ / TypeScript / Modern Ecosystem  

---

## 📋 TABLA DE CONTENIDOS

1. [Análisis del Dominio Backend](#1-análisis-del-dominio-backend)
2. [Dominios Funcionales del Frontend](#2-dominios-funcionales-del-frontend)
3. [Estrategia de Arquitectura Frontend](#3-estrategia-de-arquitectura-frontend)
4. [Stack Tecnológico Recomendado](#4-stack-tecnológico-recomendado)
5. [Arquitectura de Módulos](#5-arquitectura-de-módulos)
6. [Roadmap de Implementación por Fases](#6-roadmap-de-implementación-por-fases)
7. [Riesgos Técnicos y Decisiones Críticas](#7-riesgos-técnicos-y-decisiones-críticas)
8. [Estrategias de Calidad y Performance](#8-estrategias-de-calidad-y-performance)
9. [Consideraciones de Seguridad](#9-consideraciones-de-seguridad)
10. [Anexos y Referencias](#10-anexos-y-referencias)

---

## 1. ANÁLISIS DEL DOMINIO BACKEND

### 1.1 Características del Backend

**Arquitectura Identificada:**
- Clean Architecture + Hexagonal (Ports & Adapters)
- Patrón CQRS con MediatR
- 17 controladores REST
- 39 entidades de dominio
- Autenticación JWT con expiración de 8 horas
- 3 roles: Cliente, Freelancer, Administrador

**Complejidad del Dominio:**
- ✅ Alta complejidad de negocio (marketplace bidireccional)
- ✅ Múltiples flujos de autorización por rol
- ✅ Transacciones financieras (escrow, pagos, retiros)
- ✅ Gestión de archivos y documentos (Supabase)
- ✅ Notificaciones en tiempo real (infraestructura preparada)
- ✅ Versionado de propuestas
- ✅ Estados complejos (proyecto, propuesta, contrato, entregable)

### 1.2 Endpoints Categorizados

#### **Endpoints Críticos (Core Business)**
1. Autenticación (Login, Register)
2. Proyectos (CRUD, Search, Dashboard)
3. Propuestas (Crear, Versionar, Aceptar/Rechazar)
4. Contratos (Firmar, Descargar PDF)
5. Pagos (Escrow, Release, Withdraw)
6. Entregables (Upload, Submit, Approve/Reject)

#### **Endpoints Secundarios**
7. Mensajería en proyectos
8. Usuarios y Perfiles
9. Freelancers (Skills, Portfolio)
10. Reviews y Reputación

#### **Endpoints Administrativos**
11. Admin (Gestión de usuarios, moderación)
12. Tickets de Soporte
13. Reportes y Analytics
14. Activity Logs

### 1.3 Flujos de Estado Identificados

**Máquinas de Estado Complejas:**

```
PROYECTO:
Publicado → En Proceso → Completado
         ↓
      Cancelado

PROPUESTA:
Pendiente → Aceptada (genera contrato automático)
         ↓
Cambios Solicitados → Nueva Versión
         ↓
      Rechazada

CONTRATO:
Pendiente de Firma → Firmado → Activo → Completado

ENTREGABLE:
En Progreso → En Revisión → Aprobado (libera pago automático)
                        ↓
                    Rechazado
```

**Implicaciones para Frontend:**
- Necesidad de gestión de estado compleja
- UI debe reflejar transiciones de estado en tiempo real
- Validaciones de acciones según rol y estado actual
- Optimistic updates con rollback capability

---

## 2. DOMINIOS FUNCIONALES DEL FRONTEND

### 2.1 Dominios Core (Business Critical)

#### **1. Authentication & Authorization Domain**
**Responsabilidades:**
- Login/Register con validación
- Gestión de sesión JWT
- Refresh token strategy
- Role-based access control (RBAC)
- Protected routes y guards
- Logout y cleanup de sesión

**Complejidad:** Alta  
**Prioridad:** P0 (Bloqueante)

---

#### **2. Project Management Domain**
**Responsabilidades:**
- Creación y edición de proyectos (Cliente)
- Búsqueda y filtrado de proyectos (Freelancer)
- Dashboard de proyecto
- Timeline y actividades
- Asignación de freelancer
- Estados y transiciones

**Submodulos:**
- Project Form (wizard multi-step)
- Project Search/Discovery
- Project Detail View
- Project Dashboard (progress tracking)

**Complejidad:** Muy Alta  
**Prioridad:** P0

---

#### **3. Proposal Management Domain**
**Responsabilidades:**
- Creación de propuestas (Freelancer)
- Versionado de propuestas
- Breakdown de costos
- Timeline de entrega
- Lista de deliverables
- Sistema de comentarios
- Aceptar/Rechazar/Solicitar cambios

**Submodulos:**
- Proposal Builder (wizard)
- Proposal Version Control
- Proposal Review Interface (Cliente)
- Cost Breakdown Calculator
- Timeline Planner

**Complejidad:** Muy Alta  
**Prioridad:** P0

---

#### **4. Contract & Signature Domain**
**Responsabilidades:**
- Visualización de contrato generado
- Firma electrónica
- Descarga de PDF
- Tracking de firmas (ambas partes)
- Gestión de estados del contrato

**Complejidad:** Media  
**Prioridad:** P0

---

#### **5. Payment & Escrow Domain**
**Responsabilidades:**
- Depósito en escrow (Cliente)
- Visualización de balance
- Historial de transacciones
- Liberación automática de pagos
- Solicitud de retiro (Freelancer)
- Comprobantes de pago

**Submodulos:**
- Escrow Dashboard
- Transaction History
- Withdrawal Management
- Balance Tracker
- Receipt Generator

**Complejidad:** Muy Alta (Fintech)  
**Prioridad:** P0

---

#### **6. Deliverable Management Domain**
**Responsabilidades:**
- Upload de archivos múltiples
- Gestión de versiones de entregables
- Submit para revisión
- Approve/Reject workflow
- Descarga de archivos
- Preview de documentos

**Complejidad:** Alta  
**Prioridad:** P0

---

### 2.2 Dominios Secundarios

#### **7. Messaging & Communication Domain**
**Responsabilidades:**
- Chat por proyecto
- Adjuntos en mensajes
- Notificaciones de nuevos mensajes
- Historia de conversaciones

**Complejidad:** Media  
**Prioridad:** P1

---

#### **8. User & Profile Domain**
**Responsabilidades:**
- Perfil de usuario (Cliente/Freelancer/Admin)
- Edición de información personal
- Upload de foto de perfil
- Verificación de identidad
- Cambio de contraseña

**Complejidad:** Media  
**Prioridad:** P1

---

#### **9. Freelancer Portfolio Domain**
**Responsabilidades:**
- Gestión de portfolio items
- Skills management
- Work experience
- Reviews recibidas
- Hourly rate y disponibilidad

**Complejidad:** Media  
**Prioridad:** P1

---

#### **10. Review & Reputation Domain**
**Responsabilidades:**
- Sistema de reviews
- Rating de usuarios
- Respuesta a reviews
- Visualización de reputación

**Complejidad:** Baja  
**Prioridad:** P2

---

### 2.3 Dominios Administrativos

#### **11. Admin Panel Domain**
**Responsabilidades:**
- Dashboard administrativo
- Gestión de usuarios (activar/desactivar)
- Moderación de contenido
- Activity logs
- Configuración del sistema

**Complejidad:** Alta  
**Prioridad:** P2

---

#### **12. Support Ticket Domain**
**Responsabilidades:**
- Creación de tickets
- Seguimiento de tickets
- Asignación (Admin)
- Resolución

**Complejidad:** Baja  
**Prioridad:** P2

---

#### **13. Reporting & Analytics Domain**
**Responsabilidades:**
- Reportes de proyectos
- Estadísticas de usuario
- Métricas de plataforma
- Export a Excel/PDF

**Complejidad:** Media  
**Prioridad:** P3

---

### 2.4 Módulos Transversales (Cross-Cutting Concerns)

#### **A. Notification System**
- Toast notifications
- In-app notifications
- Real-time updates
- Notification center

#### **B. File Upload System**
- Multipart upload
- Progress tracking
- Validación de archivos
- Preview generation
- Integration con Supabase

#### **C. Form Management System**
- Validaciones complejas
- Multi-step wizards
- Auto-save drafts
- Error handling

#### **D. Navigation & Routing**
- Role-based routing
- Protected routes
- Nested routes
- Breadcrumbs
- Deep linking

#### **E. Error Handling**
- Global error boundary
- API error handling
- Retry logic
- Fallback UI

#### **F. Loading States**
- Skeleton loaders
- Suspense boundaries
- Optimistic UI
- Loading overlays

---

## 3. ESTRATEGIA DE ARQUITECTURA FRONTEND

### 3.1 Enfoque de Modularización: **Feature-Based + Domain-Driven**

**Decisión Arquitectónica:**  
Combinar **Feature-Based Architecture** con **Domain-Driven Design** para lograr:

✅ **Alta cohesión** dentro de cada dominio  
✅ **Bajo acoplamiento** entre dominios  
✅ **Escalabilidad** horizontal del equipo  
✅ **Mantenibilidad** a largo plazo  

**Estructura Propuesta:**

```
src/
├── app/                        # Application Core
│   ├── providers/              # Context providers
│   ├── router/                 # Routing configuration
│   ├── layouts/                # Layout components
│   └── App.tsx
│
├── features/                   # Feature Modules (Business Domains)
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── types/
│   │   ├── utils/
│   │   └── routes/
│   │
│   ├── projects/
│   │   ├── components/
│   │   │   ├── ProjectCard/
│   │   │   ├── ProjectForm/
│   │   │   ├── ProjectDashboard/
│   │   │   └── ProjectSearch/
│   │   ├── hooks/
│   │   │   ├── useProject.ts
│   │   │   ├── useProjectSearch.ts
│   │   │   └── useProjectMutations.ts
│   │   ├── services/
│   │   │   └── projectService.ts
│   │   ├── store/
│   │   │   └── projectSlice.ts | projectStore.ts
│   │   ├── types/
│   │   │   └── project.types.ts
│   │   └── routes/
│   │       └── ProjectRoutes.tsx
│   │
│   ├── proposals/
│   ├── contracts/
│   ├── payments/
│   ├── deliverables/
│   ├── messaging/
│   ├── users/
│   ├── freelancers/
│   ├── reviews/
│   ├── admin/
│   ├── support/
│   └── analytics/
│
├── shared/                     # Shared Resources
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Base UI (shadcn/ui, Radix, etc.)
│   │   ├── forms/
│   │   ├── tables/
│   │   ├── modals/
│   │   └── feedback/
│   │
│   ├── hooks/                  # Global hooks
│   │   ├── useApi.ts
│   │   ├── useAuth.ts
│   │   ├── useFileUpload.ts
│   │   └── useNotification.ts
│   │
│   ├── services/               # Core Services
│   │   ├── api/
│   │   │   ├── apiClient.ts
│   │   │   ├── interceptors.ts
│   │   │   └── endpoints.ts
│   │   ├── auth/
│   │   │   └── authService.ts
│   │   ├── storage/
│   │   │   └── localStorage.ts
│   │   └── upload/
│   │       └── uploadService.ts
│   │
│   ├── store/                  # Global State Management
│   │   ├── rootReducer.ts | store.ts
│   │   ├── authSlice.ts
│   │   └── notificationSlice.ts
│   │
│   ├── types/                  # Global Types
│   │   ├── api.types.ts
│   │   ├── common.types.ts
│   │   └── domain.types.ts
│   │
│   ├── utils/                  # Utility functions
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   ├── constants.ts
│   │   └── helpers.ts
│   │
│   └── config/                 # Configuration
│       ├── env.ts
│       └── constants.ts
│
├── assets/                     # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── styles/                     # Global styles
    ├── globals.css
    ├── themes/
    └── variables.css
```

---

### 3.2 Separación de Responsabilidades

#### **Principio SOLID aplicado al Frontend:**

1. **Single Responsibility Principle (SRP)**
   - Cada componente tiene una única razón para cambiar
   - Separación entre componentes de presentación y lógica

2. **Open/Closed Principle (OCP)**
   - Componentes abiertos a extensión, cerrados a modificación
   - Uso de composition over inheritance

3. **Liskov Substitution Principle (LSP)**
   - Interfaces consistentes para componentes similares

4. **Interface Segregation Principle (ISP)**
   - Props específicos, evitar interfaces gigantes

5. **Dependency Inversion Principle (DIP)**
   - Dependencias hacia abstracciones (hooks, services)
   - No dependencias directas a implementaciones concretas

---

#### **Capas de la Aplicación:**

```
┌─────────────────────────────────────────┐
│         UI LAYER (Components)           │
│  - Presentational components             │
│  - Container components                  │
│  - Layout components                     │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│      APPLICATION LAYER (Hooks)          │
│  - Business logic hooks                  │
│  - State management hooks                │
│  - Side effects management               │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│     SERVICE LAYER (API/Services)        │
│  - API client                            │
│  - Data transformation                   │
│  - Error handling                        │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│      INFRASTRUCTURE LAYER               │
│  - HTTP client (axios/fetch)             │
│  - Storage (localStorage, sessionStorage)│
│  - External services (Supabase)          │
└─────────────────────────────────────────┘
```

---

### 3.3 Manejo de Estado y Side Effects

#### **Estrategia Híbrida de Estado:**

Dado la complejidad del dominio, se recomienda una **estrategia híbrida**:

##### **A. Estado Global (Redux Toolkit / Zustand)**

**Casos de uso:**
- Autenticación (user, token, roles)
- Notificaciones globales
- Configuración de la aplicación
- Cache de datos críticos (proyectos activos, balance)

**Decisión pendiente:**
- **Redux Toolkit**: Para equipos grandes, debugging robusto, DevTools
- **Zustand**: Para equipos más pequeños, menos boilerplate, más simple

##### **B. Estado del Servidor (React Query / SWR)**

**Casos de uso:**
- Fetching de datos del backend
- Cache automático
- Revalidación en background
- Optimistic updates
- Infinite scroll / paginación

**Recomendación:** **React Query (TanStack Query)** por:
- Gestión de cache sofisticada
- Mutations con rollback
- Devtools excelentes
- Parallel queries
- Dependent queries

##### **C. Estado Local (useState, useReducer)**

**Casos de uso:**
- Estado de formularios
- UI temporal (modals, tabs, accordions)
- Estado de componentes aislados

##### **D. Estado de Formularios (React Hook Form)**

**Casos de uso:**
- Forms complejos (crear proyecto, propuesta)
- Validaciones
- Multi-step wizards
- Performance en forms grandes

---

#### **Estrategia de Side Effects:**

```typescript
// EJEMPLO CONCEPTUAL - NO IMPLEMENTAR AÚN

// 1. React Query para data fetching
const { data: projects, isLoading } = useQuery({
  queryKey: ['projects', filters],
  queryFn: () => projectService.search(filters)
});

// 2. Mutations con optimistic updates
const createProject = useMutation({
  mutationFn: projectService.create,
  onMutate: async (newProject) => {
    // Optimistic update
  },
  onError: (err, variables, context) => {
    // Rollback
  },
  onSuccess: () => {
    queryClient.invalidateQueries(['projects']);
  }
});

// 3. Estado global para auth
const { user, login, logout } = useAuthStore();

// 4. Local state para UI
const [isModalOpen, setIsModalOpen] = useState(false);
```

---

### 3.4 Estrategia de Consumo de API

#### **API Client Centralizado**

**Características:**

1. **Axios Instance configurado**
   - Base URL desde variables de entorno
   - Timeout configuration
   - Request/Response interceptors

2. **Interceptors:**
   - **Request Interceptor**: Inyectar JWT en headers
   - **Response Interceptor**: 
     - Manejo de errores 401 (token expirado)
     - Manejo de errores 403 (forbidden)
     - Transformación de respuestas

3. **Type-Safe API Calls:**
   - Tipado completo con TypeScript
   - Interfaces para Request/Response
   - Generación automática de tipos desde backend (opcional)

4. **Error Handling Strategy:**
   - Error types específicos
   - User-friendly messages
   - Retry logic configurable
   - Logging y monitoring

---

#### **Service Pattern:**

```typescript
// ESTRUCTURA CONCEPTUAL

// services/api/apiClient.ts
class ApiClient {
  private client: AxiosInstance;
  
  // Configuración base
  // Interceptors
  
  public get<T>(url: string, config?: AxiosRequestConfig): Promise<T>
  public post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
  // ... otros métodos
}

// services/projects/projectService.ts
class ProjectService {
  async search(filters: ProjectFilters): Promise<ProjectDto[]>
  async getById(id: number): Promise<ProjectDto>
  async create(data: CreateProjectRequest): Promise<ProjectDto>
  async update(id: number, data: UpdateProjectRequest): Promise<ProjectDto>
  async delete(id: number): Promise<void>
}

// features/projects/hooks/useProjects.ts
export function useProjects(filters: ProjectFilters) {
  return useQuery({
    queryKey: ['projects', filters],
    queryFn: () => projectService.search(filters)
  });
}
```

---

### 3.5 Estrategia de Seguridad (JWT, Roles, Guards)

#### **A. Gestión de JWT**

**Storage Strategy:**

⚠️ **Decisión Crítica: Dónde almacenar el JWT**

**Opciones:**

1. **localStorage** (Recomendado para este caso)
   - ✅ Persiste entre sesiones
   - ✅ Fácil acceso
   - ❌ Vulnerable a XSS
   - **Mitigación:** Sanitizar inputs, CSP headers

2. **sessionStorage**
   - ✅ Se borra al cerrar tab
   - ✅ Menos vulnerable
   - ❌ No persiste

3. **httpOnly Cookie**
   - ✅ Más seguro (no accesible por JS)
   - ❌ Requiere cambios en backend
   - ❌ CORS complexity

**Recomendación:** 
- **localStorage** con expiración de 8 horas
- Implementar **auto-logout** al expirar
- Considerar **refresh token** en futuras fases

---

#### **B. Role-Based Access Control (RBAC)**

**Estrategia:**

1. **Decode JWT en cliente**
   - Extraer `userId`, `role`, `userType`
   - Almacenar en estado global

2. **Route Guards:**
   ```
   <ProtectedRoute allowedRoles={['Cliente']}>
     <CreateProjectPage />
   </ProtectedRoute>
   ```

3. **Component-Level Guards:**
   ```
   {hasRole(['Administrador']) && <AdminPanel />}
   ```

4. **Hook-Based Permissions:**
   ```
   const { canEdit } = useProjectPermissions(project);
   ```

---

#### **C. Security Checklist**

- [ ] Validar JWT en cada request
- [ ] Auto-logout al expirar token
- [ ] Limpiar estado al hacer logout
- [ ] Sanitizar inputs de usuario
- [ ] Validar permisos en UI (aunque backend valida)
- [ ] HTTPS only en producción
- [ ] CSP headers configurados
- [ ] No exponer información sensible en console.log
- [ ] Rate limiting en cliente (evitar spam)

---

## 4. STACK TECNOLÓGICO RECOMENDADO

### 4.1 Core Stack

| Categoría | Tecnología | Justificación |
|-----------|------------|---------------|
| **Framework** | React 18+ | Ecosistema maduro, concurrent features, amplia comunidad |
| **Language** | TypeScript 5+ | Type safety, mejor DX, refactoring seguro |
| **Build Tool** | Vite | HMR ultra rápido, build optimizado, mejor que CRA |
| **Package Manager** | pnpm / npm | pnpm: más rápido, menos espacio; npm: estándar |

---

### 4.2 State Management

| Categoría | Tecnología | Justificación |
|-----------|------------|---------------|
| **Server State** | React Query (TanStack Query) | Industry standard, cache inteligente, devtools |
| **Global State** | Zustand (recomendado) o Redux Toolkit | Zustand: simple, menos boilerplate; RTK: más robusto |
| **Form State** | React Hook Form | Performance, validación, menos re-renders |

---

### 4.3 Routing

| Categoría | Tecnología | Justificación |
|-----------|------------|---------------|
| **Router** | React Router v6 | Estándar de la industria, nested routes, lazy loading |

---

### 4.4 UI Framework

**Opciones:**

#### **Opción A: Component Library + Utility CSS (Recomendado)**

| Layer | Tecnología |
|-------|------------|
| **Base Components** | Radix UI (headless) o shadcn/ui |
| **Styling** | Tailwind CSS |
| **Icons** | Lucide React o Heroicons |

**Ventajas:**
- Control total del diseño
- Componentes accesibles (a11y)
- Customización ilimitada
- Bundle size optimizado

---

#### **Opción B: Full Component Library**

| Tecnología | Pros | Cons |
|------------|------|------|
| **Material-UI (MUI)** | Completo, maduro, theming | Bundle size grande, menos flexible |
| **Ant Design** | Enterprise-ready, muchos componentes | Opiniones divididas en diseño |
| **Chakra UI** | Accesible, DX excelente | Menos componentes complejos |

---

### 4.5 File Upload & Storage

| Categoría | Tecnología | Justificación |
|-----------|------------|---------------|
| **Upload Library** | react-dropzone | Drag & drop, validación, preview |
| **Progress Tracking** | Custom con Axios progress events | Control total |
| **Storage Integration** | Supabase Client SDK | Ya usado en backend |

---

### 4.6 Data Visualization (Analytics/Reports)

| Categoría | Tecnología |
|-----------|------------|
| **Charts** | Recharts o Chart.js |
| **Tables** | TanStack Table (react-table) |

---

### 4.7 Date & Time

| Categoría | Tecnología |
|-----------|------------|
| **Date Library** | date-fns o Day.js |
| **Date Picker** | react-datepicker |

---

### 4.8 Developer Tools

| Categoría | Tecnología | Justificación |
|-----------|------------|---------------|
| **Linting** | ESLint + TypeScript ESLint | Code quality |
| **Formatting** | Prettier | Consistencia |
| **Testing** | Vitest + React Testing Library | Unit tests |
| **E2E Testing** | Playwright o Cypress | Critical flows |
| **API Mocking** | MSW (Mock Service Worker) | Testing sin backend |

---

### 4.9 DevOps & Deployment

| Categoría | Tecnología |
|-----------|------------|
| **Hosting** | Vercel, Netlify, o AWS Amplify |
| **Environment Variables** | dotenv + Vite env |
| **CI/CD** | GitHub Actions |

---

## 5. ARQUITECTURA DE MÓDULOS

### 5.1 Feature Module Template

Cada feature sigue esta estructura estándar:

```
features/[domain]/
├── components/          # UI Components del dominio
│   ├── [Feature]Card/
│   ├── [Feature]Form/
│   ├── [Feature]List/
│   └── [Feature]Detail/
│
├── hooks/              # Custom hooks del dominio
│   ├── use[Feature].ts
│   ├── use[Feature]Mutations.ts
│   └── use[Feature]Permissions.ts
│
├── services/           # API calls del dominio
│   └── [feature]Service.ts
│
├── store/              # Estado local del dominio (opcional)
│   └── [feature]Slice.ts
│
├── types/              # TypeScript types
│   ├── [feature].types.ts
│   └── [feature].schema.ts (Zod schemas)
│
├── utils/              # Utilidades del dominio
│   ├── [feature].helpers.ts
│   └── [feature].constants.ts
│
├── routes/             # Routing del dominio
│   └── [Feature]Routes.tsx
│
└── index.ts            # Public API del módulo
```

---

### 5.2 Dependency Graph (Alto Nivel)

```
┌─────────────┐
│     App     │
└──────┬──────┘
       │
       ├─────► Auth Module ──────┐
       │                         │
       ├─────► Projects ─────────┼─► Shared Services
       │          │               │   (API, Upload, etc.)
       │          ↓               │
       ├─────► Proposals ─────────┤
       │          │               │
       │          ↓               │
       ├─────► Contracts ─────────┤
       │          │               │
       │          ↓               │
       ├─────► Payments ──────────┤
       │          │               │
       │          ↓               │
       └─────► Deliverables ──────┘
```

**Reglas de Dependencia:**
- ✅ Features pueden depender de **Shared**
- ✅ Features pueden importar **tipos** de otros features
- ❌ Features NO deben importar **implementación** de otros features
- ❌ Shared NO debe depender de Features

---

### 5.3 Comunicación entre Módulos

**Opciones:**

1. **Eventos Globales (Event Bus)**
   - Para acciones cross-domain
   - Ejemplo: `project.created` → notificar a Analytics

2. **Estado Global Compartido**
   - Datos críticos (user, auth)

3. **Props Drilling (limitado)**
   - Solo en componentes con relación padre-hijo directa

4. **Context API (moderado)**
   - Para providers de features específicas

---

## 6. ROADMAP DE IMPLEMENTACIÓN POR FASES

### 🚀 FASE 1: BASE TÉCNICA (Semanas 1-2)

**Objetivo:** Establecer fundaciones técnicas sólidas.

#### **Tareas:**

1. **Setup del Proyecto**
   - [ ] Inicializar proyecto con Vite + React + TypeScript
   - [ ] Configurar ESLint + Prettier
   - [ ] Setup de Git + .gitignore
   - [ ] Estructura de carpetas inicial

2. **Configuración de Herramientas**
   - [ ] Configurar Tailwind CSS
   - [ ] Setup de React Router
   - [ ] Configurar React Query
   - [ ] Setup de Zustand (o Redux Toolkit)

3. **Shared Services**
   - [ ] API Client (Axios instance)
   - [ ] Request/Response interceptors
   - [ ] Error handling centralizado
   - [ ] Environment variables (.env)

4. **UI Foundation**
   - [ ] Instalar shadcn/ui o Radix UI
   - [ ] Crear componentes base (Button, Input, Card, etc.)
   - [ ] Setup de theme (colors, typography)
   - [ ] Layout components (Header, Footer, Sidebar)

5. **Desarrollo de Utilidades**
   - [ ] Validators (Zod schemas)
   - [ ] Formatters (dates, currency)
   - [ ] Constants
   - [ ] Helper functions

**Entregables:**
- ✅ Proyecto React configurado y funcionando
- ✅ UI components base documentados (Storybook opcional)
- ✅ API client probado con endpoint de prueba

**KPIs:**
- Build time < 5s (dev)
- Bundle size inicial < 200KB (gzipped)

---

### 🔐 FASE 2: AUTENTICACIÓN Y SESIÓN (Semanas 3-4)

**Objetivo:** Implementar flujo completo de autenticación.

#### **Tareas:**

1. **Auth Module**
   - [ ] Login form con validación
   - [ ] Register form (multi-step wizard)
   - [ ] Auth service (login, register, logout)
   - [ ] JWT storage y recuperación
   - [ ] Auth state management (Zustand/Redux)

2. **Protected Routes**
   - [ ] ProtectedRoute component
   - [ ] Role-based guards
   - [ ] Redirect a login si no autenticado

3. **User Context**
   - [ ] User profile en estado global
   - [ ] Hook useAuth()
   - [ ] Hook useUser()

4. **Session Management**
   - [ ] Auto-logout al expirar token
   - [ ] Persist session en localStorage
   - [ ] Clear session on logout

5. **Layouts por Rol**
   - [ ] Layout para Cliente
   - [ ] Layout para Freelancer
   - [ ] Layout para Admin

**Entregables:**
- ✅ Login/Register funcionales
- ✅ Rutas protegidas por rol
- ✅ Persistencia de sesión

**Testing:**
- [ ] Unit tests de auth service
- [ ] Integration tests de flujo login/logout

---

### 💼 FASE 3: FLUJOS CORE DEL NEGOCIO (Semanas 5-10)

**Objetivo:** Implementar los 6 dominios core críticos.

#### **Milestone 3.1: Projects (Semanas 5-6)**

**Features Cliente:**
- [ ] Crear proyecto (wizard multi-step)
- [ ] Editar proyecto
- [ ] Cancelar proyecto
- [ ] Ver mis proyectos
- [ ] Dashboard de proyecto

**Features Freelancer:**
- [ ] Buscar proyectos
- [ ] Filtrar por skills, budget, deadline
- [ ] Ver detalle de proyecto

**Componentes:**
- ProjectCard, ProjectForm, ProjectSearch, ProjectDetail, ProjectDashboard

---

#### **Milestone 3.2: Proposals (Semanas 7-8)**

**Features Freelancer:**
- [ ] Crear propuesta (wizard)
- [ ] Cost breakdown builder
- [ ] Timeline planner
- [ ] Lista de deliverables
- [ ] Nueva versión de propuesta

**Features Cliente:**
- [ ] Ver propuestas recibidas
- [ ] Comparar propuestas
- [ ] Aceptar/Rechazar propuesta
- [ ] Solicitar cambios
- [ ] Sistema de comentarios

**Componentes:**
- ProposalBuilder, ProposalCard, ProposalComparison, ProposalReview, CommentThread

---

#### **Milestone 3.3: Contracts (Semana 9)**

**Features:**
- [ ] Ver contrato generado (PDF viewer)
- [ ] Firmar contrato (firma electrónica)
- [ ] Descargar PDF
- [ ] Estado de firmas (ambas partes)

**Componentes:**
- ContractViewer, SignatureComponent, ContractStatus

---

#### **Milestone 3.4: Payments & Escrow (Semana 10)**

**Features Cliente:**
- [ ] Depositar fondos en escrow
- [ ] Ver balance
- [ ] Historial de transacciones

**Features Freelancer:**
- [ ] Ver balance y earnings
- [ ] Solicitar retiro
- [ ] Historial de transacciones
- [ ] Descargar comprobantes

**Componentes:**
- EscrowDashboard, TransactionHistory, WithdrawalForm, BalanceCard

---

#### **Milestone 3.5: Deliverables (Semana 11)**

**Features Freelancer:**
- [ ] Upload de archivos (drag & drop)
- [ ] Submit para revisión
- [ ] Ver entregables del proyecto

**Features Cliente:**
- [ ] Ver entregables
- [ ] Aprobar/Rechazar
- [ ] Descargar archivos
- [ ] Preview de documentos

**Componentes:**
- FileUploader, DeliverableCard, DeliverableReview, FilePreview

---

#### **Milestone 3.6: Messaging (Semana 12)**

**Features:**
- [ ] Chat de proyecto
- [ ] Enviar mensajes
- [ ] Adjuntar archivos
- [ ] Historia de conversación
- [ ] Notificación de nuevos mensajes

**Componentes:**
- ChatWindow, MessageList, MessageInput, FileAttachment

---

**Entregables Fase 3:**
- ✅ 6 dominios core funcionales end-to-end
- ✅ Flujo completo: Publicar proyecto → Propuesta → Contrato → Pago → Entrega

**Testing:**
- [ ] E2E tests de flujos críticos (Playwright)
- [ ] Performance testing (Lighthouse)

---

### 🎨 FASE 4: FUNCIONALIDADES AVANZADAS (Semanas 13-16)

**Objetivo:** Completar features secundarias y administrativas.

#### **4.1 User & Profile Management (Semana 13)**
- [ ] Perfil de usuario
- [ ] Edición de perfil
- [ ] Upload de foto
- [ ] Cambio de contraseña
- [ ] Verificación de identidad

#### **4.2 Freelancer Portfolio (Semana 14)**
- [ ] Gestión de portfolio
- [ ] Skills management
- [ ] Work experience
- [ ] Reviews recibidas

#### **4.3 Review System (Semana 15)**
- [ ] Dejar review
- [ ] Ver reviews
- [ ] Responder a reviews
- [ ] Rating system

#### **4.4 Admin Panel (Semana 16)**
- [ ] Dashboard administrativo
- [ ] Gestión de usuarios
- [ ] Moderación de contenido
- [ ] Activity logs
- [ ] Reportes

#### **4.5 Support Tickets**
- [ ] Crear ticket
- [ ] Ver mis tickets
- [ ] (Admin) Gestión de tickets

---

### 🚀 FASE 5: HARDENING, UX, PERFORMANCE (Semanas 17-20)

**Objetivo:** Optimización y preparación para producción.

#### **5.1 Performance Optimization (Semana 17)**
- [ ] Code splitting por ruta
- [ ] Lazy loading de componentes pesados
- [ ] Image optimization (lazy loading, WebP)
- [ ] Bundle analysis y reducción
- [ ] Memoization de componentes costosos
- [ ] Virtual scrolling en listas largas

**Targets:**
- Lighthouse score > 90
- First Contentful Paint < 1.5s
- Time to Interactive < 3s

---

#### **5.2 UX Enhancements (Semana 18)**
- [ ] Skeleton loaders en todas las pantallas
- [ ] Optimistic UI updates
- [ ] Error boundaries con fallback UI
- [ ] Empty states
- [ ] Loading states
- [ ] Success/Error feedback (toasts)
- [ ] Animaciones y transiciones
- [ ] Drag & drop pulido
- [ ] Responsive design (mobile-first)

---

#### **5.3 Accessibility (A11y) (Semana 19)**
- [ ] ARIA labels
- [ ] Keyboard navigation
- [ ] Focus management
- [ ] Screen reader testing
- [ ] Color contrast compliance (WCAG AA)
- [ ] Skip links
- [ ] Error announcements

**Target:** WCAG 2.1 Level AA compliance

---

#### **5.4 Security Hardening (Semana 19)**
- [ ] Input sanitization
- [ ] XSS protection
- [ ] CSRF tokens (si aplica)
- [ ] Rate limiting en cliente
- [ ] Secure headers (CSP, X-Frame-Options)
- [ ] Dependency audit (npm audit)
- [ ] Remove console.logs en producción

---

#### **5.5 Testing & QA (Semana 20)**
- [ ] Unit tests (coverage > 70%)
- [ ] Integration tests
- [ ] E2E tests de flujos críticos
- [ ] Cross-browser testing
- [ ] Mobile testing (iOS, Android)
- [ ] Performance testing
- [ ] Security testing (OWASP Top 10)

---

#### **5.6 Documentation (Semana 20)**
- [ ] README completo
- [ ] Storybook para componentes (opcional)
- [ ] API documentation (TSDoc)
- [ ] Deployment guide
- [ ] Environment setup guide

---

#### **5.7 Deployment & Monitoring (Semana 20)**
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Environment variables por ambiente
- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics, Mixpanel)
- [ ] Performance monitoring (Lighthouse CI)
- [ ] Rollback strategy

---

## 7. RIESGOS TÉCNICOS Y DECISIONES CRÍTICAS

### 7.1 Riesgos Técnicos

#### **🔴 RIESGO ALTO**

| # | Riesgo | Impacto | Mitigación |
|---|--------|---------|------------|
| **R1** | **Complejidad del estado en propuestas** | Las propuestas tienen 3 sub-entidades (breakdown, timeline, deliverables) con versionado | Usar React Hook Form con field arrays, validación progresiva |
| **R2** | **Upload de archivos grandes** | Timeout, experiencia degradada | Implementar chunked upload, progress tracking, pause/resume |
| **R3** | **Gestión de roles compleja** | 3 roles con permisos diferentes en cada pantalla | Crear hook `usePermissions`, centralizar lógica de permisos |
| **R4** | **Sincronización de estados (optimistic updates)** | Proyectos, propuestas, pagos cambian de estado | Usar React Query con rollback, invalidación inteligente |
| **R5** | **Expiración de JWT sin refresh token** | Usuario pierde sesión inesperadamente | Auto-logout con aviso 5min antes, guardar draft de forms |

---

#### **🟡 RIESGO MEDIO**

| # | Riesgo | Impacto | Mitigación |
|---|--------|---------|------------|
| **R6** | **Performance en listados largos** | Search de proyectos puede devolver cientos de resultados | Virtual scrolling (react-window), paginación |
| **R7** | **Incompatibilidad de navegadores** | Features modernas (ESNext) | Babel transpilation, polyfills |
| **R8** | **Bundle size grande** | Con todas las features, bundle > 1MB | Code splitting agresivo, tree shaking, dynamic imports |
| **R9** | **Testing de flujos complejos** | E2E tests frágiles | MSW para mocking, tests incrementales |

---

#### **🟢 RIESGO BAJO**

| # | Riesgo | Impacto | Mitigación |
|---|--------|---------|------------|
| **R10** | **Dependencias obsoletas** | Vulnerabilidades de seguridad | Dependabot, auditoría mensual |
| **R11** | **Inconsistencia de UI** | Sin design system | shadcn/ui + Tailwind, Storybook |

---

### 7.2 Decisiones Críticas (Requieren Validación)

#### **DECISIÓN 1: Global State Management**

**Opciones:**

| Opción | Pros | Cons | Voto |
|--------|------|------|------|
| **Redux Toolkit** | Robusto, DevTools, gran comunidad | Boilerplate, curva de aprendizaje | ⚠️ |
| **Zustand** | Simple, menos código, rápido | Menos features, comunidad menor | ✅ Recomendado |
| **Jotai** | Atomic, muy moderno | Muy nuevo, menos madurez | ❌ |

**Recomendación:** **Zustand** para este proyecto.

**Razón:** Simplicidad sin sacrificar funcionalidad. El equipo puede ser productivo más rápido.

---

#### **DECISIÓN 2: UI Component Library**

**Opciones:**

| Opción | Pros | Cons | Voto |
|--------|------|------|------|
| **shadcn/ui + Tailwind** | Customizable, control total, moderno | Requiere más setup inicial | ✅ Recomendado |
| **Material-UI** | Completo, maduro | Bundle grande, menos flexible | ⚠️ |
| **Ant Design** | Enterprise-ready, muchos componentes | Opiniones divididas en diseño | ⚠️ |
| **Chakra UI** | Accesible, DX excelente | Menos componentes complejos | ✅ Alternativa |

**Recomendación:** **shadcn/ui + Tailwind CSS**

---

#### **DECISIÓN 3: JWT Storage**

**Opciones:**

| Opción | Seguridad | UX | Complejidad | Voto |
|--------|-----------|-----|-------------|------|
| **localStorage** | Media (vulnerable a XSS) | Excelente (persiste) | Baja | ✅ |
| **sessionStorage** | Media-Alta | Regular (no persiste) | Baja | ⚠️ |
| **httpOnly Cookie** | Alta | Excelente | Alta (requiere backend) | ❌ |

**Recomendación:** **localStorage** con mitigaciones de XSS.

---

#### **DECISIÓN 4: Testing Strategy**

**Propuesta:**

| Tipo | Framework | Coverage Target |
|------|-----------|-----------------|
| **Unit Tests** | Vitest + RTL | > 70% |
| **Integration Tests** | Vitest + MSW | Flujos críticos |
| **E2E Tests** | Playwright | 15-20 escenarios críticos |

**¿Implementar TDD?**
- ❌ No para todo el proyecto (ralentiza en fase inicial)
- ✅ Sí para lógica crítica (payments, permissions)

---

#### **DECISIÓN 5: File Upload Strategy**

**Opciones:**

| Opción | Pros | Cons | Voto |
|--------|------|------|------|
| **Direct to Supabase Storage** | Rápido, no pasa por backend | Expone keys al cliente | ⚠️ |
| **Upload via Backend** | Más seguro, control total | Más lento, carga backend | ✅ |
| **Signed URLs (Supabase)** | Seguro, rápido | Más complejo | ✅ Ideal |

**Recomendación:** **Signed URLs** si backend lo soporta, sino **Upload via Backend**.

---

#### **DECISIÓN 6: Real-time Notifications**

**¿Implementar en Fase 1?**

- ❌ No, dejar para fase posterior
- ✅ Usar polling en Fase 1 (cada 30s para notificaciones)
- ✅ WebSocket/SignalR en Fase 5+

---

#### **DECISIÓN 7: Monorepo vs Multi-repo**

**Propuesta:** **Multi-repo** (frontend separado del backend)

**Razón:**
- Diferentes equipos
- Diferentes ciclos de deployment
- Menos complejidad inicial

---

#### **DECISIÓN 8: Internacionalización (i18n)**

**¿Implementar multi-idioma?**

- ❌ No en Fase 1 (solo español)
- ✅ Preparar estructura para futuro (react-i18next)
- ✅ Usar constantes para textos (no hardcodear)

---

## 8. ESTRATEGIAS DE CALIDAD Y PERFORMANCE

### 8.1 Performance Budget

**Targets iniciales:**

| Métrica | Target | Critical |
|---------|--------|----------|
| **First Contentful Paint (FCP)** | < 1.5s | < 2.5s |
| **Largest Contentful Paint (LCP)** | < 2.5s | < 4.0s |
| **Time to Interactive (TTI)** | < 3.0s | < 5.0s |
| **Total Bundle Size (gzipped)** | < 200KB | < 300KB |
| **Main Thread Blocking Time** | < 200ms | < 600ms |

---

### 8.2 Code Quality Enforcement

**ESLint Rules:**
- `react-hooks/exhaustive-deps` (warning)
- `no-console` (error en producción)
- `@typescript-eslint/no-explicit-any` (warning)
- `react/prop-types` (off, usar TypeScript)

**Pre-commit Hooks (Husky):**
- Lint staged files
- Type checking
- Unit tests de archivos modificados

**Pull Request Requirements:**
- [ ] No TypeScript errors
- [ ] ESLint passing
- [ ] Tests passing
- [ ] Coverage no disminuye

---

### 8.3 Monitoring & Observability

**Error Tracking:**
- Sentry para errores de runtime
- Source maps para debugging

**Analytics:**
- Google Analytics 4 o Mixpanel
- Eventos custom por feature

**Performance Monitoring:**
- Lighthouse CI en cada deploy
- Web Vitals tracking

---

## 9. CONSIDERACIONES DE SEGURIDAD

### 9.1 Security Checklist

**Frontend Security:**

- [ ] **XSS Protection**
  - Sanitizar inputs de usuario
  - Usar `dangerouslySetInnerHTML` con extremo cuidado
  - CSP headers configurados

- [ ] **CSRF Protection**
  - JWT en Authorization header (no cookies)
  - Validar origen de requests

- [ ] **Dependency Security**
  - `npm audit` regular
  - Dependabot configurado
  - Actualizar dependencias críticas

- [ ] **Data Exposure**
  - No loggear información sensible
  - No exponer JWT en URLs
  - Remover console.logs en producción

- [ ] **HTTPS Only**
  - Forzar HTTPS en producción
  - Secure cookies (si se usan)

- [ ] **Rate Limiting**
  - Limitar clicks en botones críticos
  - Debounce en search inputs

---

### 9.2 Secure Coding Practices

**Validación:**
- Validar en cliente Y servidor (nunca solo cliente)
- Usar Zod schemas para validación tipada

**Autenticación:**
- Nunca almacenar contraseñas en estado
- Limpiar estado sensible en logout
- Auto-logout en inactividad (opcional)

**File Uploads:**
- Validar tipo de archivo
- Validar tamaño de archivo
- Sanitizar nombres de archivo

---

## 10. ANEXOS Y REFERENCIAS

### 10.1 Glosario de Términos

| Término | Definición |
|---------|------------|
| **Escrow** | Cuenta de garantía donde se depositan fondos hasta completar entregables |
| **Deliverable** | Entregable de trabajo del freelancer |
| **Proposal** | Propuesta que un freelancer envía a un proyecto |
| **Contract** | Contrato generado automáticamente al aceptar propuesta |
| **JWT** | JSON Web Token para autenticación |
| **RBAC** | Role-Based Access Control |

---

### 10.2 Recursos Recomendados

**Documentación:**
- React Docs: https://react.dev
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- React Query: https://tanstack.com/query/latest
- Tailwind CSS: https://tailwindcss.com
- shadcn/ui: https://ui.shadcn.com

**Libros:**
- "Atomic Design" - Brad Frost
- "Refactoring UI" - Adam Wathan

**Cursos:**
- Epic React - Kent C. Dodds
- TypeScript Deep Dive

---

### 10.3 Team Structure Recomendada

**Para equipo de 4-6 developers:**

| Rol | Responsabilidad |
|-----|-----------------|
| **Tech Lead** | Arquitectura, decisiones técnicas, code reviews |
| **Senior Dev 1** | Auth + Projects + Proposals |
| **Senior Dev 2** | Contracts + Payments + Deliverables |
| **Mid Dev 1** | Messaging + Users + Freelancers |
| **Mid Dev 2** | Reviews + Support + Admin |
| **Junior Dev** | Shared components, testing, documentación |

**Sprints:** 2 semanas  
**Retrospectivas:** Cada sprint  
**Code Reviews:** Obligatorias, 2 aprobaciones mínimo  

---

### 10.4 Definition of Done

**Una feature está "Done" cuando:**

- [ ] Código implementado y funcional
- [ ] TypeScript sin errores
- [ ] Unit tests escritos (> 70% coverage)
- [ ] Integration tests para flujos críticos
- [ ] E2E test para happy path (features críticas)
- [ ] Code review aprobado (2 reviewers)
- [ ] Responsive en mobile/tablet/desktop
- [ ] Accesibilidad básica (keyboard navigation, ARIA)
- [ ] Loading states implementados
- [ ] Error handling implementado
- [ ] Documentación actualizada (comments, README)
- [ ] Performance budget cumplido
- [ ] QA testing passed
- [ ] Merge a `main`

---

## 📊 RESUMEN EJECUTIVO

### Arquitectura Propuesta
✅ **Feature-Based + Domain-Driven**  
✅ **Separation of Concerns** (UI → Hooks → Services → Infrastructure)  
✅ **Type-Safe** (TypeScript estricto)  
✅ **Testable** (Dependency injection, mocking)  

### Stack Core
- React 18 + TypeScript 5 + Vite
- React Query (server state) + Zustand (global state)
- React Router v6
- shadcn/ui + Tailwind CSS
- React Hook Form

### Timeline Estimado
- **Fase 1 (Base):** 2 semanas
- **Fase 2 (Auth):** 2 semanas
- **Fase 3 (Core Business):** 8 semanas
- **Fase 4 (Advanced Features):** 4 semanas
- **Fase 5 (Hardening):** 4 semanas
- **TOTAL:** **20 semanas (~5 meses)** con equipo de 4-6 developers

### Riesgos Críticos
1. Complejidad de estado en propuestas
2. Upload de archivos grandes
3. Gestión de roles y permisos
4. Expiración de JWT sin refresh token

### Próximos Pasos Inmediatos
1. ✅ **Validar decisiones críticas** con el equipo (State management, UI library)
2. ✅ **Setup del proyecto** (Fase 1, Semana 1)
3. ✅ **Crear mock API** (MSW) para desarrollo paralelo
4. ✅ **Kickoff meeting** con equipo frontend y backend

---

**Este documento es un plan vivo. Debe actualizarse según aprendizajes del equipo.**

**Última actualización:** 2026-02-05  
**Próxima revisión:** Después de Fase 1
