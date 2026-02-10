# 🛠️ GUÍA PASO A PASO: CONFIGURACIÓN DE POSTGRESQL

## ⚠️ PROBLEMA DETECTADO

El comando `dotnet ef database update` está fallando con:
```
Exception while reading from stream
```

Esto indica que **no se puede conectar** al servidor PostgreSQL de Render.

---

## 🔍 POSIBLES CAUSAS

1. **Servidor PostgreSQL está inactivo** (suspendido en Render)
2. **Firewall/IP bloqueada** (Render bloquea IPs no autorizadas)
3. **Credenciales incorrectas** (poco probable)
4. **SSL/TLS issue** (certificado o configuración)

---

## ✅ SOLUCIÓN: CONFIGURACIÓN MANUAL PASO A PASO

### OPCIÓN 1: USAR POSTGRESQL LOCAL (MÁS RÁPIDO) ⚡

Si quieres avanzar rápido sin depender de Render:

#### Paso 1.1: Instalar PostgreSQL localmente

**Windows:**
1. Descargar: https://www.postgresql.org/download/windows/
2. Instalar con estas opciones:
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres` (o la que prefieras)

#### Paso 1.2: Crear base de datos

```sql
-- Abrir pgAdmin o psql
CREATE DATABASE freelink;
```

#### Paso 1.3: Actualizar appsettings.json

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=freelink;Username=postgres;Password=postgres"
  }
}
```

#### Paso 1.4: Aplicar migraciones

```bash
cd FreeLink\FreeLink
dotnet ef database update
```

**Resultado esperado:**
```
Build started...
Build succeeded.
Applying migration '20251203055718_InitialPostgreSQL'.
Done.
```

---

### OPCIÓN 2: ARREGLAR CONEXIÓN A RENDER (MÁS COMPLEJO) 🔧

Si quieres usar el PostgreSQL remoto de Render:

#### Paso 2.1: Verificar estado del servidor

1. Ir a: https://dashboard.render.com/
2. Login con tu cuenta
3. Buscar el servicio PostgreSQL: `freelink`
4. Verificar que esté **Active** (no suspended)

**Si está suspendido:**
- Free tier de Render suspende servicios inactivos después de 14 días
- Necesitas upgrade a plan pagado o reactivar

#### Paso 2.2: Verificar IP Whitelisting

1. En Render dashboard → PostgreSQL service
2. Settings → Access Control
3. Verificar si hay restricción de IPs
4. **Agregar tu IP actual** o poner `0.0.0.0/0` (allow all) para testing

#### Paso 2.3: Obtener connection string actualizado

1. En Render → PostgreSQL → Connections
2. Copiar **Internal Connection String** o **External Connection String**
3. Actualizar `appsettings.json`

Ejemplo:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "postgresql://[NUEVO_STRING_DE_RENDER]"
  }
}
```

#### Paso 2.4: Probar conexión

```bash
# Usando psql (si lo tienes instalado)
psql "postgresql://freelink_user:ixjbULBGpE2xxok8GBY3EL8SA6EKhDnQ@dpg-d4nsu8pr0fns73dj9msg-a.oregon-postgres.render.com:5432/freelink?sslmode=require"

# Si conecta:
\dt   # Listar tablas (debería estar vacío)
\q    # Salir
```

---

## 🎯 RECOMENDACIÓN

**Para desarrollo local:** Usa **OPCIÓN 1 (PostgreSQL local)**

**Ventajas:**
- ✅ Más rápido
- ✅ No depende de internet
- ✅ Control total
- ✅ Sin límites de conexiones
- ✅ Mejor performance

**Para producción:** Usa Render u otro servicio cloud

---

## 📋 PASOS SIGUIENTES (DESPUÉS DE POSTGRESQL)

Una vez que PostgreSQL esté funcionando (local o remoto):

### 1. Aplicar migraciones ✅

```bash
cd c:\Users\Lenovo\FREELINK_REACT\FreeLink\FreeLink
dotnet ef database update
```

**Verificar éxito:**
```
Applying migration '20251203055718_InitialPostgreSQL'.
Done.
```

### 2. Verificar tablas creadas ✅

**Usando pgAdmin o DBeaver:**
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

**Deberías ver ~30 tablas:**
- users
- projects
- proposals
- contracts
- transactions
- etc.

### 3. Crear usuario de prueba ✅

**Generar hash BCrypt:**
1. Ir a: https://bcrypt-generator.com/
2. Input: `Test123!`
3. Rounds: `11` (default)
4. Copiar hash generado

**Ejecutar SQL:**
```sql
INSERT INTO users (
    email, passwordhash, usertype, 
    firstname, lastname, phonenumber, 
    country, city, 
    isverified, isactive, createdat
) VALUES (
    'cliente@test.com',
    '$2a$11$[TU_HASH_BCRYPT_AQUI]',  -- Reemplazar con hash real
    'Cliente',
    'Usuario', 'Cliente', '+1234567890',
    'Estados Unidos', 'Nueva York',
    true, true,
    CURRENT_TIMESTAMP
);

-- Verificar creación
SELECT userid, email, usertype, firstname 
FROM users 
WHERE email = 'cliente@test.com';
```

### 4. Reiniciar backend ✅

```bash
# El backend actual sigue corriendo con la vieja connection string
# Necesitas reiniciarlo

# Presiona Ctrl+C en el terminal donde corre dotnet run
# Luego:
cd c:\Users\Lenovo\FREELINK_REACT\FreeLink\FreeLink
dotnet run
```

### 5. Probar login en frontend ✅

```
1. Ir a: http://localhost:3000/login

2. Ingresar:
   Email: cliente@test.com
   Password: Test123!

3. Verificar:
   ✅ Network tab: POST /api/auth/login → 200 OK
   ✅ Response contiene: { token: "...", user: {...} }
   ✅ localStorage tiene: freelink_auth_token
   ✅ Redirección a: /client/dashboard
   ✅ Header muestra: "Usuario Cliente"
```

---

## 🚨 TROUBLESHOOTING

### Error: "A network-related instance error occurred"

**Causa:** No se puede conectar a PostgreSQL

**Solución:**
1. Verificar que PostgreSQL está corriendo (local o remoto)
2. Verificar puerto correcto (5432)
3. Verificar firewall no bloquea conexión

### Error: "Password authentication failed"

**Causa:** Credenciales incorrectas

**Solución:**
1. Verificar username/password en connection string
2. En PostgreSQL local, resetear password del user postgres

### Error: "Database does not exist"

**Causa:** Base de datos no creada

**Solución:**
```sql
-- En psql o pgAdmin
CREATE DATABASE freelink;
```

### Error: Migration fails with FK constraint

**Causa:** Orden de creación de tablas

**Solución:**
```bash
# Bajar todas las migraciones
dotnet ef database update 0

# Aplicar de nuevo
dotnet ef database update
```

---

## 📊 CHECKLIST DE PROGRESO

```
□ PostgreSQL instalado/accesible
□ Base de datos "freelink" creada
□ Connection string actualizado en appsettings.json
□ Backend reiniciado con nueva configuración
□ Migraciones aplicadas (dotnet ef database update)
□ Tablas verificadas (~30 tablas creadas)
□ Hash BCrypt generado para password "Test123!"
□ Usuario creado con INSERT SQL
□ Usuario verificado con SELECT
□ Backend corriendo sin errores
□ Frontend corriendo sin errores
□ Login probado en http://localhost:3000/login
□ JWT recibido y guardado
□ Redirección a dashboard exitosa
```

---

## 💡 SIGUIENTE PASO INMEDIATO

**TE RECOMIENDO:**

1. **Instalar PostgreSQL local** (15 minutos)
   - Descargar de postgresql.org
   - Instalar con defaults
   - Crear DB "freelink"

2. **Actualizar appsettings.json** (1 minuto)
   - Connection string a localhost

3. **Aplicar migraciones** (2 minutos)
   - `dotnet ef database update`

4. **Crear usuario** (3 minutos)
   - Generar hash BCrypt
   - INSERT SQL

5. **Probar login** (2 minutos)
   - Frontend login
   - Verificar JWT

**Total: ~25 minutos y sistema 100% funcional** ✅

---

## ❓ ¿NECESITAS AYUDA?

**Si eliges PostgreSQL local:**
- Dime cuando lo instales
- Te ayudo con el connection string exacto
- Te genero el hash BCrypt
- Te doy el SQL exacto para el usuario

**Si prefieres arreglar Render:**
- Ve a render.com dashboard
- Verifica estado del servicio
- Comparte screenshot si necesitas ayuda

**¡Avísame con qué opción vas y te guío!** 👍
