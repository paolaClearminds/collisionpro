# ✅ Separación Completa: Auth vs Users

## 🎯 Separación de Responsabilidades

### 🔐 AuthService - SOLO Autenticación

**Ubicación:** `src/modules/auth/auth.service.ts`

**Responsabilidad:** Manejar autenticación, sesiones y recuperación de contraseña.

**Endpoints (`/api/auth`):**
- ✅ `POST /api/auth/register` - Registro público (crea solo en Supabase Auth)
- ✅ `POST /api/auth/login` - Inicio de sesión
- ✅ `POST /api/auth/refresh` - Actualizar token
- ✅ `POST /api/auth/forgot-password` - Solicitar recuperación
- ✅ `POST /api/auth/reset-password` - Restablecer contraseña
- ✅ `POST /api/auth/change-password` - Cambiar contraseña (requiere auth)
- ✅ `POST /api/auth/logout` - Cerrar sesión (requiere auth)

**Base de datos:** Solo Supabase Auth (no toca tabla `users`)

---

### 👥 UsersService - Gestión de Usuarios

**Ubicación:** `src/modules/users/users.service.ts`

**Responsabilidad:** Gestionar usuarios en la base de datos con roles y sucursales.

**Endpoints (`/api/users`):**
- ✅ `POST /api/users` - Crear usuario (admin) - **Con rol y sucursal**
- ✅ `GET /api/users` - Listar usuarios (filtros y paginación)
- ✅ `GET /api/users/:id` - Obtener usuario por ID
- ✅ `GET /api/users/me` - Obtener perfil del usuario autenticado
- ✅ `PATCH /api/users/:id` - Actualizar usuario - **Incluye rol y sucursal**
- ✅ `PATCH /api/users/:id/avatar` - Actualizar avatar
- ✅ `DELETE /api/users/:id` - Eliminar usuario

**Base de datos:** Prisma (tabla `users` con relaciones a `roles` y `branches`)

---

## 📋 DTOs Actualizados

### CreateUserDto
```typescript
{
  email: string;              // Requerido
  password: string;           // Requerido
  full_name: string;          // Requerido
  role_id?: number;           // ✨ Opcional - ID del rol
  branch_id?: number;         // ✨ Opcional - ID de la sucursal
  avatar_url?: string;        // Opcional
  status?: string;            // Opcional - 'ACTIVE' | 'INACTIVE'
}
```

### UpdateUserDto
```typescript
{
  email?: string;
  full_name?: string;
  role_id?: number;           // ✨ Puede actualizar el rol
  branch_id?: number;          // ✨ Puede actualizar la sucursal
  avatar_url?: string;
  status?: string;
}
```

---

## 🔄 Flujo de Trabajo

### Escenario 1: Registro Público
1. Usuario se registra → `POST /api/auth/register`
2. Se crea en Supabase Auth
3. **Opcional:** Admin crea registro completo → `POST /api/users` (con rol y sucursal)

### Escenario 2: Crear Usuario (Admin)
1. Admin crea usuario → `POST /api/users`
2. Se crea en Supabase Auth (automáticamente)
3. Se crea en tabla `users` con:
   - `auth_user_id` (vínculo con Supabase)
   - `role_id` (rol asignado)
   - `branch_id` (sucursal asignada)

### Escenario 3: Actualizar Usuario
1. Admin actualiza → `PATCH /api/users/:id`
2. Se actualiza en tabla `users`
3. Si cambia email, también se actualiza en Supabase Auth

---

## 📊 Estructura de Respuesta

### Respuesta de Usuario
```typescript
{
  id: number;                    // ID de la tabla users
  auth_user_id: string;          // UUID de Supabase Auth
  email: string;
  full_name: string;
  avatar_url: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  last_login: Date | null;
  created_at: Date;
  role: {
    id: number;
    name: string;                // Ej: 'Administrador', 'Asesor'
    permissions: object;         // Permisos del rol
  } | null;
  branch: {
    id: number;
    name: string;                // Ej: 'Quito Norte'
    city: string;                // Ej: 'Quito'
  } | null;
}
```

---

## ✅ Validaciones Implementadas

### Al Crear Usuario
- ✅ Email único (no puede existir en tabla `users`)
- ✅ Rol existe (si se proporciona `role_id`)
- ✅ Sucursal existe (si se proporciona `branch_id`)
- ✅ Crea en Supabase Auth automáticamente

### Al Actualizar Usuario
- ✅ Email único (si se cambia, no puede estar en uso)
- ✅ Rol existe (si se proporciona `role_id`)
- ✅ Sucursal existe (si se proporciona `branch_id`)
- ✅ Sincroniza con Supabase Auth si cambia email

---

## 🎯 Endpoints por Responsabilidad

| Endpoint | Servicio | Propósito |
|----------|----------|-----------|
| `POST /api/auth/register` | AuthService | Registro público |
| `POST /api/auth/login` | AuthService | Autenticación |
| `POST /api/users` | UsersService | Crear usuario con rol |
| `GET /api/users` | UsersService | Listar usuarios |
| `PATCH /api/users/:id` | UsersService | Actualizar (incluye rol) |
| `DELETE /api/users/:id` | UsersService | Eliminar usuario |

---

## 📝 Ejemplo de Uso

### Crear Usuario con Rol y Sucursal
```bash
POST /api/users
{
  "email": "asesor@ejemplo.com",
  "password": "Password123!",
  "full_name": "María González",
  "role_id": 2,        // ID del rol 'Asesor'
  "branch_id": 1       // ID de la sucursal 'Quito Norte'
}
```

### Actualizar Rol de Usuario
```bash
PATCH /api/users/1
{
  "role_id": 1         // Cambiar a 'Administrador'
}
```

### Actualizar Sucursal
```bash
PATCH /api/users/1
{
  "branch_id": 2       // Cambiar a 'Quito Sur'
}
```

---

## ✅ Estado Final

- ✅ **AuthService:** Solo autenticación (sin gestión de usuarios)
- ✅ **UsersService:** Gestión completa con Prisma (incluye roles y sucursales)
- ✅ **DTOs:** Actualizados con `role_id` y `branch_id`
- ✅ **Swagger:** Documentación actualizada con nuevos campos
- ✅ **Validaciones:** Roles y sucursales se validan antes de asignar
- ✅ **Separación clara:** Sin duplicación de responsabilidades

