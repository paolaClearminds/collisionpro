# 🚀 Guía Completa de Prisma con Supabase

Esta guía te explica cómo trabajar con Prisma para gestionar las migraciones de base de datos con Supabase.

## 📋 Tabla de Contenidos

1. [Configuración Inicial](#configuración-inicial)
2. [Obtener Connection String](#obtener-connection-string)
3. [Primera Migración](#primera-migración)
4. [Flujo de Trabajo con Migraciones](#flujo-de-trabajo-con-migraciones)
5. [Sincronización Bidireccional](#sincronización-bidireccional)
6. [Comandos Útiles](#comandos-útiles)

## 🔧 Configuración Inicial

### Paso 1: Instalar Dependencias

Las dependencias ya están instaladas:
- `@prisma/client` - Cliente de Prisma
- `prisma` - CLI de Prisma (dev dependency)

### Paso 2: Configurar DATABASE_URL

Necesitas agregar la variable `DATABASE_URL` a tu archivo `.env`:

```env
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres?schema=public
```

**Cómo obtener el Connection String:**

1. Ve a tu proyecto en [app.supabase.com](https://app.supabase.com)
2. Ve a **Settings** > **Database**
3. Busca la sección **Connection string**
4. Selecciona **URI** (no Transaction)
5. Copia el string y reemplaza `[YOUR-PASSWORD]` con tu `SUPABASE_DB_PASSWORD`

**Ejemplo:**
```
postgresql://postgres.abcdefghijklmnop:CollisonPro26*-*@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

**Nota importante:** Si usas el connection string con `pooler`, cambia el puerto de `6543` a `5432` y elimina `?pgbouncer=true` para Prisma:

```
postgresql://postgres.abcdefghijklmnop:CollisonPro26*-*@aws-0-us-east-1.pooler.supabase.com:5432/postgres?schema=public
```

O mejor aún, usa el connection string directo (sin pooler) que encontrarás en la misma página.

## 🗄️ Primera Migración

### Opción A: Si ya tienes tablas en Supabase (Pull Schema)

Si ya ejecutaste las migraciones SQL manualmente:

```bash
# 1. Sincronizar el schema de Prisma con la base de datos existente
yarn prisma:pull

# 2. Generar el cliente de Prisma
yarn prisma:generate
```

Esto actualizará `prisma/schema.prisma` con las tablas que ya existen.

### Opción B: Crear migración desde cero

Si no tienes tablas aún:

```bash
# 1. Crear y aplicar la migración inicial
yarn prisma:migrate --name init

# 2. Generar el cliente de Prisma
yarn prisma:generate
```

## 🔄 Flujo de Trabajo con Migraciones

### Escenario 1: Cambiar el Schema (Código → Base de Datos)

Cuando necesitas agregar/modificar campos en el modelo:

#### Paso 1: Modificar `prisma/schema.prisma`

```prisma
model UserProfile {
  id        String   @id @db.Uuid
  fullName  String?  @map("full_name") @db.VarChar(100)
  avatarUrl String?  @map("avatar_url") @db.Text
  phone     String?  @db.VarChar(20)
  role      String   @default("user") @db.VarChar(50)
  // ✨ NUEVO CAMPO
  bio       String?  @db.Text
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz(6)

  @@map("user_profiles")
}
```

#### Paso 2: Crear y Aplicar la Migración

```bash
# Crear migración con un nombre descriptivo
yarn prisma:migrate --name add_bio_to_user_profile
```

Esto:
- ✅ Crea un archivo de migración SQL en `prisma/migrations/`
- ✅ Aplica la migración a la base de datos
- ✅ Genera el cliente de Prisma actualizado

#### Paso 3: Verificar los Cambios

```bash
# Abrir Prisma Studio para ver los datos
yarn prisma:studio
```

### Escenario 2: Cambios en Supabase (Base de Datos → Código)

Si alguien modificó la base de datos directamente en Supabase:

#### Paso 1: Sincronizar el Schema

```bash
# Pull trae los cambios de la BD al schema
yarn prisma:pull
```

Esto actualiza `prisma/schema.prisma` con los cambios de la base de datos.

#### Paso 2: Crear Migración para Documentar el Cambio

```bash
# Crear una migración que refleje los cambios
yarn prisma:migrate --name sync_with_supabase_changes --create-only

# Revisar el archivo de migración generado
# Luego aplicarla
yarn prisma:migrate:deploy
```

#### Paso 3: Regenerar el Cliente

```bash
yarn prisma:generate
```

## 🔀 Sincronización Bidireccional

### Desarrollo Rápido (db push)

Para desarrollo rápido sin crear archivos de migración:

```bash
# Sincroniza el schema con la BD sin crear migración
yarn prisma:push
```

**⚠️ Advertencia:** 
- No crea archivos de migración
- Úsalo solo en desarrollo
- En producción, siempre usa `prisma:migrate`

### Desarrollo con Migraciones (Recomendado)

```bash
# Crea migración y la aplica
yarn prisma:migrate --name nombre_descriptivo
```

**✅ Ventajas:**
- Historial completo de cambios
- Puedes revertir migraciones
- Mejor para trabajo en equipo
- Requerido en producción

## 📝 Comandos Útiles

### Generación y Sincronización

```bash
# Generar el cliente de Prisma (después de cambiar schema)
yarn prisma:generate

# Sincronizar schema con la BD (BD → código)
yarn prisma:pull

# Sincronizar BD con el schema (código → BD, sin migración)
yarn prisma:push

# Formatear el archivo schema.prisma
yarn prisma:format
```

### Migraciones

```bash
# Crear y aplicar nueva migración
yarn prisma:migrate --name nombre_migracion

# Aplicar migraciones pendientes (producción)
yarn prisma:migrate:deploy

# Resetear la base de datos (⚠️ elimina todos los datos)
yarn prisma:migrate:reset
```

### Visualización

```bash
# Abrir Prisma Studio (interfaz visual)
yarn prisma:studio
```

## 🎯 Ejemplos de Uso Común

### Ejemplo 1: Agregar un Nuevo Campo

```prisma
// 1. Modificar schema.prisma
model UserProfile {
  // ... campos existentes
  emailNotifications Boolean @default(true) @map("email_notifications")
}

// 2. Crear migración
yarn prisma:migrate --name add_email_notifications

// 3. El cliente se regenera automáticamente
```

### Ejemplo 2: Cambiar Tipo de Campo

```prisma
// 1. Modificar schema.prisma
model UserProfile {
  // Cambiar de String? a String (hacer obligatorio)
  fullName String @map("full_name") @db.VarChar(100)
}

// 2. Crear migración
yarn prisma:migrate --name make_fullname_required

// ⚠️ Asegúrate de que todos los registros existentes tengan valor
```

### Ejemplo 3: Agregar Relación

```prisma
// 1. Agregar modelo relacionado
model Post {
  id        String   @id @default(uuid())
  title     String
  content   String?
  authorId  String   @map("author_id") @db.Uuid
  author    UserProfile @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now()) @map("created_at")
  
  @@map("posts")
}

// 2. Agregar relación en UserProfile
model UserProfile {
  // ... campos existentes
  posts Post[]
}

// 3. Crear migración
yarn prisma:migrate --name add_posts_relation
```

## 🔍 Verificar Estado de Migraciones

```bash
# Ver estado de migraciones
yarn prisma migrate status

# Ver historial de migraciones
ls prisma/migrations/
```

## ⚠️ Mejores Prácticas

1. **Siempre crea migraciones con nombres descriptivos:**
   ```bash
   yarn prisma:migrate --name add_user_bio_field
   ```

2. **Revisa las migraciones antes de aplicarlas:**
   - Los archivos SQL están en `prisma/migrations/`
   - Revisa que sean correctos antes de hacer commit

3. **No modifiques migraciones ya aplicadas:**
   - Si necesitas cambiar algo, crea una nueva migración

4. **En producción, usa `migrate deploy`:**
   ```bash
   yarn prisma:migrate:deploy
   ```

5. **Mantén el schema sincronizado:**
   - Si alguien más cambió la BD, usa `prisma:pull`
   - Luego crea una migración para documentar

6. **Usa Prisma Studio para explorar datos:**
   ```bash
   yarn prisma:studio
   ```

## 🐛 Solución de Problemas

### Error: "P1001: Can't reach database server"

- Verifica que `DATABASE_URL` sea correcta
- Asegúrate de que el puerto sea `5432` (no `6543` para pooler)
- Verifica que tu IP esté en la whitelist de Supabase

### Error: "Migration failed"

- Revisa el archivo de migración en `prisma/migrations/`
- Verifica que no haya conflictos con datos existentes
- Puedes hacer rollback con `prisma migrate resolve --rolled-back <migration_name>`

### Schema desincronizado

```bash
# Sincronizar desde la BD
yarn prisma:pull

# Luego crear migración para documentar
yarn prisma:migrate --name sync_schema --create-only
```

## 📚 Recursos Adicionales

- [Documentación de Prisma](https://www.prisma.io/docs)
- [Prisma con PostgreSQL](https://www.prisma.io/docs/concepts/database-connectors/postgresql)
- [Guía de Migraciones](https://www.prisma.io/docs/guides/migrate)

## 🎉 ¡Listo!

Ahora tienes Prisma configurado y puedes gestionar tus migraciones de forma profesional. 

**Flujo recomendado:**
1. Modifica `schema.prisma`
2. Ejecuta `yarn prisma:migrate --name descripcion`
3. Prisma genera el SQL y lo aplica automáticamente
4. El cliente se regenera con los nuevos tipos

