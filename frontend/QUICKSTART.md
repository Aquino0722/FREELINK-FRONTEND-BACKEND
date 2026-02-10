# 🚀 INICIO RÁPIDO - FreeLink Frontend

## ⚡ Setup en 3 Pasos

### 1️⃣ Instalar Dependencias

```bash
cd frontend
npm install
```

**Esto instalará automáticamente:**
- React 18 + TypeScript
- Vite
- React Router v6
- TanStack React Query
- Zustand
- Axios
- React Hook Form + Zod
- Tailwind CSS
- shadcn/ui components
- Lucide React icons
- React Hot Toast
- Y todas las dependencias necesarias

### 2️⃣ Configurar Backend URL

El archivo `.env` ya está creado con valores default:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_ENV=development
VITE_ENABLE_MOCKS=false
```

**Si tu backend corre en otro puerto, edita `.env` y cambia la URL.**

### 3️⃣ Iniciar Desarrollo

```bash
npm run dev
```

**La aplicación estará en:** `http://localhost:3000`

---

## 🧪 Probar la Aplicación

### Login

1. Navega a `http://localhost:3000/login`
2. Usa credenciales válidas de tu backend
3. Serás redirigido al dashboard según tu rol:
   - **Cliente** → `/client/dashboard`
   - **Freelancer** → `/freelancer/dashboard`
   - **Admin** → `/admin/dashboard`

### Rutas Disponibles

- `/` - Landing page
- `/login` - Login form
- `/register` - Registro (placeholder por ahora)
- `/client/dashboard` - Dashboard del cliente (requiere rol Cliente)
- `/freelancer/dashboard` - Dashboard del freelancer (requiere rol Freelancer)
- `/admin/dashboard` - Dashboard del admin (requiere rol Administrador)

---

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev              # Puerto 3000

# Build
npm run build            # Compilar para producción
npm run preview          # Preview del build

# Calidad
npm run lint             # Verificar código
npm run lint:fix         # Auto-fix
npm run format           # Formatear con Prettier
npm run type-check       # TypeScript check

# Testing
npm run test             # Ejecutar tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage
```

---

## 🏗️ Arquitectura Generada

```
✅ Configuración base (Vite, TypeScript, Tailwind)
✅ Cliente API con interceptors JWT
✅ React Query + Zustand  
✅ Sistema de rutas con guards por rol
✅ Layouts (Main, Auth, Dashboard)
✅ Componentes UI base (shadcn/ui)
✅ Feature Auth completo (Login)
✅ Tipos TypeScript (mapeo del backend)
✅ Utilidades (formatters, validators, helpers)
✅ Sistema de notificaciones (Toast)
```

---

## 🚧 Features Por Implementar

Los siguientes features tienen la estructura base pero requieren código:

1. **RegisterForm** - Wizard de registro multi-step
2. **Projects** - CRUD de proyectos
3. **Proposals** - Sistema de propuestas con versionado
4. **Contracts** - Visualización y firma de contratos
5. **Payments** - Escrow, transacciones, retiros
6. **Deliverables** - Upload de archivos y revisión
7. **Messaging** - Chat por proyecto
8. **Profile** - Gestión de perfil
9. **Freelancer Portfolio** - Skills y portfolio
10. **Reviews** - Sistema de calificaciones
11. **Admin Panel** - Gestión de plataforma
12. **Support** - Tickets de soporte

**Ver `README.md` para guías de implementación completas.**

---

## ❓ Troubleshooting

### No se pueden instalar dependencias

```bash
# Limpiar cache e intentar de nuevo
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Errores de TypeScript

Los errores de TypeScript son normales hasta que instales las dependencias:

```bash
npm install
npm run type-check
```

### El backend no responde

Verifica que:
1. El backend está corriendo
2. La URL en `.env` es correcta
3. El backend acepta requests de `localhost:3000` (CORS)

### Errores 401 (Unauthorized)

El token JWT puede haber expirado. Cierra sesión y vuelve a iniciar sesión.

---

## 📚 Recursos

- **Documentación completa**: Ver `README.md`
- **Plan de Arquitectura**: Ver `../FRONTEND_ARCHITECTURE_PLAN.md`
- **Plan de Ejecución Fase 1**: Ver `../PHASE_1_EXECUTION_PLAN.md`

---

## ✨ Estado Actual

**El proyecto está 100% funcional para:**
- ✅ Login con JWT
- ✅ Guards por rol
- ✅ Navegación por rol
- ✅ Logout
- ✅ Persistencia de sesión

**Listo para desarrollar features de negocio siguiendo los patterns establecidos.**

---

¡Feliz desarrollo! 🚀
