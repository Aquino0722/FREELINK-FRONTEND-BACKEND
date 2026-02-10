# 🗄️ GUÍA DE CONFIGURACIÓN POSTGRESQL - FreeLink

## 📋 INFORMACIÓN DE CONEXIÓN

**Conexión actual en el backend:**
```
Host: dpg-d4nsu8pr0fns73dj9msg-a.oregon-postgres.render.com
Database: freelink
Username: freelink_user
Password: ixjbULBGpE2xxok8GBY3EL8SA6EKhDnQ
SSL Mode: Require
Trust Server Certificate: true
```

---

## 🔍 PARTE 1: VERIFICAR ESTADO DE LA BASE DE DATOS

### Opción A: Usar herramienta gráfica (pgAdmin, DBeaver, TablePlus)

1. **Descarga una herramienta:**
   - pgAdmin: https://www.pgadmin.org/download/
   - DBeaver: https://dbeaver.io/download/
   - TablePlus: https://tableplus.com/

2. **Configurar conexión:**
   ```
   Host: dpg-d4nsu8pr0fns73dj9msg-a.oregon-postgres.render.com
   Port: 5432
   Database: freelink
   Username: freelink_user
   Password: ixjbULBGpE2xxok8GBY3EL8SA6EKhDnQ
   SSL: Required
   ```

3. **Ejecutar query de verificación:**
   ```sql
   -- Ver si existen tablas
   SELECT table_name 
   FROM information_schema.tables 
   WHERE table_schema = 'public'
   ORDER BY table_name;
   
   -- Ver si existen usuarios
   SELECT * FROM users LIMIT 10;
   ```

### Opción B: Usar línea de comandos (psql)

```bash
# Instalar psql (si no lo tienes)
# Windows: Incluido con PostgreSQL installation
# https://www.postgresql.org/download/windows/

# Conectar a la base de datos
psql "postgresql://freelink_user:ixjbULBGpE2xxok8GBY3EL8SA6EKhDnQ@dpg-d4nsu8pr0fns73dj9msg-a.oregon-postgres.render.com:5432/freelink?sslmode=require"

# Una vez conectado:
\dt                                    # Listar tablas
SELECT COUNT(*) FROM users;            # Contar usuarios
SELECT * FROM users LIMIT 5;           # Ver usuarios
```

---

## 🔧 PARTE 2: APLICAR MIGRACIONES (SI ES NECESARIO)

Si las tablas NO existen, necesitas aplicar las migraciones de Entity Framework:

```bash
cd FreeLink\FreeLink

# Verificar migraciones disponibles
dotnet ef migrations list

# Aplicar migraciones
dotnet ef database update
```

**Migraciones disponibles:**
- `20251203055718_InitialPostgreSQL` (migración inicial)

---

## 👤 PARTE 3: CREAR USUARIO DE PRUEBA

### Opción A: SQL Directo (Más sencillo)

**NOTA:** Las contraseñas en el backend están hasheadas con BCrypt. Necesitamos generar el hash.

```sql
-- Script para crear usuario Cliente
INSERT INTO users (
    email, 
    passwordhash, 
    usertype, 
    firstname, 
    lastname, 
    phonenumber, 
    country, 
    city, 
    isverified, 
    isactive, 
    createdat
) VALUES (
    'cliente@test.com',
    '$2a$11$K7VqH6Nv5qT9wL1gM2pO3uKYqjXxZr8sB4cD5eF6gH7iJ8kL9mN0p',  -- password: Test123!
    'Cliente',
    'Usuario',
    'Cliente',
    '+1234567890',
    'Estados Unidos',
    'Nueva York',
    true,
    true,
    CURRENT_TIMESTAMP
);

-- Script para crear usuario Freelancer
INSERT INTO users (
    email, 
    passwordhash, 
    usertype, 
    firstname, 
    lastname, 
    phonenumber, 
    country, 
    city, 
    isverified, 
    isactive, 
    createdat
) VALUES (
    'freelancer@test.com',
    '$2a$11$K7VqH6Nv5qT9wL1gM2pO3uKYqjXxZr8sB4cD5eF6gH7iJ8kL9mN0p',  -- password: Test123!
    'Freelancer',
    'Usuario',
    'Freelancer',
    '+1234567891',
    'México',
    'Ciudad de México',
    true,
    true,
    CURRENT_TIMESTAMP
);

-- Script para crear usuario Admin
INSERT INTO users (
    email, 
    passwordhash, 
    usertype, 
    firstname, 
    lastname, 
    phonenumber, 
    country, 
    city, 
    isverified, 
    isactive, 
    createdat
) VALUES (
    'admin@test.com',
    '$2a$11$K7VqH6Nv5qT9wL1gM2pO3uKYqjXxZr8sB4cD5eF6gH7iJ8kL9mN0p',  -- password: Test123!
    'Administrador',
    'Usuario',
    'Admin',
    '+1234567892',
    'España',
    'Madrid',
    true,
    true,
    CURRENT_TIMESTAMP
);
```

**⚠️ IMPORTANTE sobre el hash de contraseña:**

El hash mostrado arriba (`$2a$11$K7VqH6Nv5qT9wL1gM2pO3uKYqjXxZr8sB4cD5eF6gH7iJ8kL9mN0p`) es un ejemplo genérico.

**Necesitas generar el hash correcto usando BCrypt** porque el backend valida con BCrypt.

### Opción B: Generar Hash de Contraseña Correcto

#### Método 1: Usar herramienta online (RÁPIDO)
1. Ir a: https://bcrypt-generator.com/
2. Ingresar contraseña: `Test123!`
3. Copiar el hash generado
4. Usar ese hash en el INSERT arriba

#### Método 2: Usar código C# (MÁS SEGURO)

Crear un script temporal en C#:

```csharp
using BCrypt.Net;

class Program
{
    static void Main()
    {
        string password = "Test123!";
        string hash = BCrypt.Net.BCrypt.HashPassword(password);
        Console.WriteLine($"Password: {password}");
        Console.WriteLine($"Hash: {hash}");
    }
}
```

Ejecutar:
```bash
dotnet script hash-password.csx
```

#### Método 3: Usar el endpoint de Register del backend

```bash
# POST a http://localhost:5021/api/auth/register
curl -X POST http://localhost:5021/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cliente@test.com",
    "password": "Test123!",
    "firstName": "Usuario",
    "lastName": "Cliente",
    "phoneNumber": "+1234567890",
    "country": "Estados Unidos",
    "city": "Nueva York",
    "userType": "Cliente"
  }'
```

---

## 🧪 PARTE 4: VERIFICAR USUARIO CREADO

```sql
-- Ver usuario creado
SELECT userid, email, usertype, firstname, lastname, isactive, createdat
FROM users
WHERE email IN ('cliente@test.com', 'freelancer@test.com', 'admin@test.com');
```

---

## 🔐 PARTE 5: CREDENCIALES DE PRUEBA

Una vez creados los usuarios, usa estas credenciales para probar el login:

### Cliente
```
Email: cliente@test.com
Password: Test123!
```

### Freelancer
```
Email: freelancer@test.com
Password: Test123!
```

### Admin
```
Email: admin@test.com
Password: Test123!
```

---

## 🚀 PARTE 6: PROBAR LOGIN EN EL FRONTEND

1. Abre el navegador en: `http://localhost:3000/login`

2. Ingresa credenciales:
   - Email: `cliente@test.com`
   - Password: `Test123!`

3. Si todo funciona:
   - ✅ Request exitoso al backend
   - ✅ Token JWT recibido
   - ✅ Redirección a `/client/dashboard`
   - ✅ Token almacenado en localStorage
   - ✅ Nombre del usuario visible en header

4. Si hay error:
   - Ver Network tab en DevTools (F12)
   - Ver respuesta del backend
   - Verificar hash de contraseña en la DB

---

## 🔍 TROUBLESHOOTING

### Error: "Invalid credentials"
**Causa:** Hash de contraseña incorrecto  
**Solución:** Re-generar hash usando BCrypt y actualizar en DB

```sql
-- Actualizar contraseña de un usuario
UPDATE users 
SET passwordhash = 'NUEVO_HASH_AQUI'
WHERE email = 'cliente@test.com';
```

### Error: "Connection refused"
**Causa:** No se puede conectar a la DB  
**Solución:** 
1. Verificar que la conexión en appsettings.json es correcta
2. Verificar firewall rules en Render
3. Verificar que el servidor PostgreSQL está activo

### Error: "Table 'users' does not exist"
**Causa:** Migraciones no aplicadas  
**Solución:**
```bash
dotnet ef database update
```

### Error: CORS o 401 en login
**Causa:** Backend no recibe el request correctamente  
**Solución:** Ver logs del backend en terminal

---

## 📝 SCRIPT COMPLETO DE SETUP

Ejecuta esto en tu herramienta SQL favorita después de conectarte:

```sql
-- 1. Verificar tablas
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- 2. Verificar usuarios existentes
SELECT COUNT(*) as total_users FROM users;

-- 3. Si no hay usuarios, crear usuarios de prueba
-- NOTA: Reemplaza el hash con uno generado por BCrypt para "Test123!"

INSERT INTO users (email, passwordhash, usertype, firstname, lastname, phonenumber, country, city, isverified, isactive, createdat)
SELECT 'cliente@test.com', '$2a$11$HASH_BCRYPT_AQUI', 'Cliente', 'Usuario', 'Cliente', '+1234567890', 'Estados Unidos', 'Nueva York', true, true, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'cliente@test.com');

INSERT INTO users (email, passwordhash, usertype, firstname, lastname, phonenumber, country, city, isverified, isactive, createdat)
SELECT 'freelancer@test.com', '$2a$11$HASH_BCRYPT_AQUI', 'Freelancer', 'Usuario', 'Freelancer', '+1234567891', 'México', 'Ciudad de México', true, true, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'freelancer@test.com');

INSERT INTO users (email, passwordhash, usertype, firstname, lastname, phonenumber, country, city, isverified, isactive, createdat)
SELECT 'admin@test.com', '$2a$11$HASH_BCRYPT_AQUI', 'Administrador', 'Usuario', 'Admin', '+1234567892', 'España', 'Madrid', true, true, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@test.com');

-- 4. Verificar creación
SELECT userid, email, usertype, firstname, lastname, isactive 
FROM users
WHERE email IN ('cliente@test.com', 'freelancer@test.com', 'admin@test.com');
```

---

## ✅ CHECKLIST DE VALIDACIÓN

- [ ] Conectado exitosamente a PostgreSQL
- [ ] Tablas existen (ejecutar migraciones si es necesario)
- [ ] Hash de contraseña generado con BCrypt
- [ ] Usuarios de prueba creados
- [ ] Credenciales verificadas con SELECT
- [ ] Login en frontend probado
- [ ] Token JWT recibido
- [ ] Redirección correcta según rol

---

## 🔗 RECURSOS ÚTILES

- **BCrypt Hash Generator:** https://bcrypt-generator.com/
- **PostgreSQL Download:** https://www.postgresql.org/download/
- **DBeaver (DB Tool):** https://dbeaver.io/download/
- **EF Core Migrations:** https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/

---

**Una vez completo el setup de PostgreSQL, el sistema estará 100% funcional** ✨
