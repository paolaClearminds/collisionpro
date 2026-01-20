# Sistema de Login - Documentación

## Descripción General

Se ha implementado un sistema completo de autenticación y login con control de acceso basado en roles para COLLISION PRO.

## Características Implementadas

### 1. Pantalla de Login

- Pantalla inicial que se muestra cuando el usuario aún no está autenticado
- Formulario con campos Email y Contraseña
- Muestra credenciales de prueba para facilitar el acceso
- Diseño responsive con tema oscuro consistente

### 2. Autenticación de Usuario

- Función `authenticateUser(email, password)`
- Valida email y contraseña contra la base de datos de usuarios
- Contraseña de prueba: "password"
- Establece la sesión en `appState.usuarioLogueado` e `isLoggedIn`

### 3. Usuarios Predefinidos

#### Administrador

- **Email:** admin@collisionpro.com
- **Contraseña:** password
- **Rol:** administrador
- **Acceso:** Todas las sucursales, todas las vistas

#### Asesor 1 (Quito Norte)

- **Email:** asesor1@collisionpro.com
- **Contraseña:** password
- **Rol:** asesor
- **Acceso:** Solo Quito Norte

#### Asesor 2 (Guayaquil)

- **Email:** asesor2@collisionpro.com
- **Contraseña:** password
- **Rol:** asesor
- **Acceso:** Solo Guayaquil

### 4. Control de Acceso Basado en Roles

#### Administrador (administrador)

- ✅ Acceso a todas las sucursales
- ✅ Visualiza todas las vistas del sistema
- ✅ El filtro de sucursal muestra: "Todas", "Quito Norte", "Quito Sur", "Guayaquil"
- ✅ Puede ver reportes consolidados

#### Asesor (asesor)

- ✅ Acceso solo a sucursales asignadas
- ✅ El filtro de sucursal muestra solo su(s) sucursal(es)
- ✅ Visualiza solo datos de su sucursal asignada
- ✅ No puede cambiar a otras sucursales

### 5. Información del Usuario en Header

- Muestra nombre del usuario logueado
- Muestra rol (Administrador/Asesor)
- Botón "Cerrar Sesión" para logout

### 6. Función de Logout

- Función `logout()`
- Limpia la sesión
- Retorna a la pantalla de login
- Restablece: usuarioLogueado = null, isLoggedIn = false

### 7. Verificación de Acceso

- Función `canAccessSucursal(sucursal)` para validar permisos
- Devuelve true si el usuario puede acceder a la sucursal
- Retorna false si no hay usuario logueado

## Cambios en Archivos

### app.js

1. **appState actualizado** (línea 360)
   - Agregados: `usuarioLogueado: null`, `isLoggedIn: false`

2. **Nuevas funciones de autenticación** (líneas ~420-465)
   - `authenticateUser(email, password)` - Valida credenciales
   - `logout()` - Cierra sesión
   - `canAccessSucursal(sucursal)` - Verifica acceso
   - `renderLogin()` - Renderiza pantalla de login
   - `handleLogin(event)` - Maneja envío de formulario

3. **render() modificado** (línea 3190)
   - Verifica `!appState.isLoggedIn` al inicio
   - Muestra login si no está autenticado
   - Actualiza selector de sucursales según rol
   - Muestra información de usuario en header
   - Oculta header y sidebar en pantalla de login

4. **Inicialización actualizada** (línea 3524)
   - Agregado: `render()` en DOMContentLoaded para iniciar con login

### index.html

1. **Header modificado** (línea 50)
   - Agregado div `header-user-info` para mostrar usuario y botón logout

### styles.css

1. **Estilos de Login** (después de línea 165)
   - `.login-container` - Contenedor full-screen
   - `.login-box` - Caja modal del login
   - `.login-header` - Encabezado con logo
   - `.login-help` - Sección de credenciales de prueba

2. **Estilos de Usuario en Header** (después de línea 165)
   - `.header-user-info` - Contenedor de info del usuario
   - `.user-info` - Nombre y rol del usuario
   - `.user-name` - Nombre del usuario
   - `.user-role` - Rol del usuario
   - `.btn-logout` - Botón de cerrar sesión

## Flujo de Uso

### Primer Acceso

1. Usuario ingresa a la aplicación
2. Se muestra pantalla de login
3. Usuario ingresa credenciales
4. Sistema valida y establece sesión

### Durante la Sesión

1. Header muestra: Nombre usuario | Rol | Botón Logout
2. Filtro de sucursales se adapta al rol:
   - Admin: Todas las sucursales
   - Asesor: Solo su sucursal asignada
3. Datos mostrados filtrados según permisos

### Cerrar Sesión

1. Usuario hace clic en "Cerrar Sesión"
2. Se limpia la sesión
3. Retorna a pantalla de login

## Seguridad

⚠️ **Nota:** Este es un sistema de demostración. En producción, se debe:

- Usar autenticación backend con JWT/tokens seguros
- Hashear contraseñas con algoritmos fuertes (bcrypt, argon2)
- Implementar HTTPS/TLS
- Usar sesiones seguras con httpOnly cookies
- Implementar rate limiting para intentos fallidos
- Agregar 2FA/MFA

## Testing Recomendado

1. **Login Admin**
   - Email: admin@collisionpro.com
   - Clave: password
   - ✓ Debe ver todas las sucursales
   - ✓ Debe acceder a todas las vistas

2. **Login Asesor 1**
   - Email: asesor1@collisionpro.com
   - Clave: password
   - ✓ Debe ver solo "Quito Norte"
   - ✓ Debe poder ver datos de esa sucursal

3. **Login Asesor 2**
   - Email: asesor2@collisionpro.com
   - Clave: password
   - ✓ Debe ver solo "Guayaquil"
   - ✓ Debe poder ver datos de esa sucursal

4. **Logout**
   - Hacer clic en "Cerrar Sesión"
   - ✓ Debe retornar a pantalla de login
   - ✓ Debe limpiar datos de sesión

5. **Credenciales Incorrectas**
   - Ingresar email/clave incorrectos
   - ✓ Debe mostrar alerta de error
   - ✓ Debe mantener en pantalla de login
