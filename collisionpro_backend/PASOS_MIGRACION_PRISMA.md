# 📋 Pasos para Migrar a Prisma

Sigue estos pasos en orden para configurar Prisma con tu base de datos de Supabase.

## ✅ Paso 1: Configurar DATABASE_URL

1. Ve a tu proyecto en Supabase: [app.supabase.com](https://app.supabase.com)
2. Ve a **Settings** > **Database**
3. Busca **Connection string**
4. Selecciona **URI** (no Transaction)
5. Copia el connection string
6. Agrega a tu archivo `.env`:

```env
DATABASE_URL=postgresql://postgres.xxxxx:TU_PASSWORD@db.xxxxx.supabase.co:5432/postgres?schema=public
```

**⚠️ Importante:**
- Reemplaza `TU_PASSWORD` con tu `SUPABASE_DB_PASSWORD`
- Si el puerto es `6543` (pooler), cámbialo a `5432`
- Elimina `?pgbouncer=true` si existe
- Agrega `?schema=public` al final

## ✅ Paso 2: Sincronizar Schema Existente (Si ya tienes tablas)

Si ya ejecutaste las migraciones SQL manualmente:

```bash
# Sincronizar el schema de Prisma con las tablas existentes
yarn prisma:pull

# Generar el cliente de Prisma
yarn prisma:generate
```

Esto actualizará `prisma/schema.prisma` con las tablas que ya existen en Supabase.

## ✅ Paso 3: Crear Primera Migración (Si no tienes tablas)

Si aún no tienes tablas en Supabase:

```bash
# Crear y aplicar la migración inicial
yarn prisma:migrate --name init

# Generar el cliente de Prisma
yarn prisma:generate
```

## ✅ Paso 4: Verificar que Funciona

```bash
# Abrir Prisma Studio para ver tus datos
yarn prisma:studio
```

Deberías ver la tabla `user_profiles` si ya existe.

## ✅ Paso 5: Actualizar Servicios (Opcional)

Puedes actualizar tus servicios para usar Prisma en lugar de Supabase directamente. 

**Ejemplo:** `users.service.ts` puede usar Prisma:

```typescript
import { PrismaService } from '../prisma/prisma.service';

constructor(private prisma: PrismaService) {}

async findOne(id: string) {
  return this.prisma.userProfile.findUnique({
    where: { id }
  });
}
```

## 🎯 Flujo de Trabajo Futuro

### Cuando Necesites Agregar/Modificar Campos:

1. **Modifica `prisma/schema.prisma`**
   ```prisma
   model UserProfile {
     // ... campos existentes
     bio String? @db.Text  // ✨ Nuevo campo
   }
   ```

2. **Crea y aplica la migración**
   ```bash
   yarn prisma:migrate --name add_bio_field
   ```

3. **¡Listo!** La migración se aplica automáticamente y el cliente se regenera.

### Si Alguien Modificó la BD Directamente:

1. **Sincroniza el schema**
   ```bash
   yarn prisma:pull
   ```

2. **Crea migración para documentar**
   ```bash
   yarn prisma:migrate --name sync_changes --create-only
   yarn prisma:migrate:deploy
   ```

## 📚 Comandos Útiles

```bash
# Ver estado de migraciones
yarn prisma migrate status

# Abrir Prisma Studio (interfaz visual)
yarn prisma:studio

# Formatear schema
yarn prisma:format

# Generar cliente (después de cambiar schema)
yarn prisma:generate
```

## 🎉 ¡Listo!

Ahora tienes Prisma configurado. Consulta `GUIA_PRISMA_MIGRACIONES.md` para más detalles sobre el flujo de trabajo completo.

