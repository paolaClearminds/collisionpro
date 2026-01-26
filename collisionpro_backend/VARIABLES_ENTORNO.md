# 📋 Variables de Entorno - Explicación Completa

## ✅ Variables Requeridas

### 1. `NODE_ENV`
**¿Por qué la necesitamos?**
- Controla el comportamiento de la aplicación según el entorno
- En `development`: Las migraciones pueden ejecutarse automáticamente, más logs
- En `production`: Comportamiento optimizado, menos logs
- Valor por defecto: `development`

```env
NODE_ENV=development
```

### 2. `PORT`
**¿Por qué la necesitamos?**
- Puerto donde correrá el servidor
- Valor por defecto: `30001`

```env
PORT=30001
```

### 3. `FRONTEND_URL`
**¿Por qué la necesitamos?**
- URL del frontend para configurar CORS
- Permite que el frontend se comunique con el backend
- Valor por defecto: `http://localhost:3000`

```env
FRONTEND_URL=http://localhost:3000
```

### 4. `SUPABASE_URL`
**¿Por qué la necesitamos?**
- URL de tu proyecto de Supabase
- Se usa para conectarse a la API de Supabase
- **Obtener en**: Settings > API > Project URL

```env
SUPABASE_URL=https://tu-proyecto.supabase.co
```

### 5. `SUPABASE_ANON_KEY`
**¿Por qué la necesitamos?**
- Clave pública de Supabase (segura para frontend)
- Se usa para:
  - Verificar tokens JWT (en `jwt.strategy.ts`)
  - Operaciones del cliente
- **Obtener en**: Settings > API > Project API keys > anon public

```env
SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 6. `SUPABASE_SERVICE_ROLE_KEY`
**¿Por qué la necesitamos?**
- Clave secreta de Supabase (SOLO backend)
- Se usa para:
  - Operaciones administrativas
  - Crear usuarios
  - Acceder a datos sin RLS
- ⚠️ **NUNCA** la expongas en el frontend
- **Obtener en**: Settings > API > Project API keys > service_role secret

```env
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui
```

### 7. `SUPABASE_DB_PASSWORD`
**¿Por qué la necesitamos?**
- Contraseña de la base de datos PostgreSQL
- Se establece al crear el proyecto
- **Obtener en**: Settings > Database > Database password

```env
SUPABASE_DB_PASSWORD=tu_contraseña_aqui
```

## ❌ Variables que NO Necesitamos

### 1. `JWT_SECRET` - NO ES NECESARIO

**¿Por qué no la necesitamos?**

Con Supabase, **NO necesitas configurar un `JWT_SECRET`** porque:

1. **Supabase maneja los JWT automáticamente:**
   - Cuando un usuario hace login, Supabase genera tokens JWT
   - Estos tokens están firmados con la `SUPABASE_ANON_KEY`
   - La estrategia JWT (`jwt.strategy.ts`) usa `SUPABASE_ANON_KEY` para verificar los tokens

2. **Cómo funciona:**
   ```typescript
   // En jwt.strategy.ts
   secretOrKey: configService.get<string>('supabase.anonKey')
   ```
   - Usamos `SUPABASE_ANON_KEY` como secreto para verificar tokens
   - No necesitamos un secreto adicional

3. **Ventajas:**
   - Menos configuración
   - Supabase maneja la expiración y renovación de tokens
   - Más seguro (Supabase gestiona las claves)

**Si intentas usar `JWT_SECRET`:**
- Los tokens generados por Supabase no coincidirán
- La verificación fallará
- No funcionará la autenticación

### 2. `SUPABASE_ACCESS_TOKEN` - OPCIONAL

**¿Cuándo la necesitas?**

Solo si usas el **CLI de Supabase** para:
- Ejecutar migraciones desde la línea de comandos
- Sincronizar esquemas
- Operaciones de desarrollo avanzadas

**¿Cómo obtenerla?**
1. Ve a [app.supabase.com](https://app.supabase.com)
2. Account Settings (tu avatar) > Access Tokens
3. Genera un nuevo token

**Si NO usas el CLI:**
- No necesitas esta variable
- Puedes ejecutar migraciones manualmente en el SQL Editor

```env
# Solo si usas: supabase db push, supabase link, etc.
SUPABASE_ACCESS_TOKEN=opcional
```

## 📝 Resumen

### Variables Requeridas (7):
1. ✅ `NODE_ENV`
2. ✅ `PORT`
3. ✅ `FRONTEND_URL`
4. ✅ `SUPABASE_URL`
5. ✅ `SUPABASE_ANON_KEY`
6. ✅ `SUPABASE_SERVICE_ROLE_KEY`
7. ✅ `SUPABASE_DB_PASSWORD`

### Variables Opcionales (1):
- ⚪ `SUPABASE_ACCESS_TOKEN` (solo para CLI)

### Variables que NO necesitas:
- ❌ `JWT_SECRET` (Supabase lo maneja automáticamente)

## 🔍 Verificación

Para verificar que todas las variables están configuradas:

```bash
# Ver el archivo .env
cat .env  # Linux/Mac
type .env # Windows CMD
Get-Content .env # Windows PowerShell
```

Asegúrate de que todas las variables requeridas tengan valores (no estén vacías).

## 🐛 Problemas Comunes

### Error: "Token inválido"
- Verifica que `SUPABASE_ANON_KEY` sea correcta
- No uses `JWT_SECRET`, usa `SUPABASE_ANON_KEY`

### Error: "Usuario no encontrado"
- Verifica que `SUPABASE_SERVICE_ROLE_KEY` sea correcta
- Esta clave se usa para operaciones administrativas

### Error: "No se puede conectar a Supabase"
- Verifica que `SUPABASE_URL` sea correcta
- Verifica que todas las claves sean válidas

