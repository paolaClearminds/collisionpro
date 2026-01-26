# 📁 Estructura del Proyecto - CollisionPro Backend

Esta documentación describe la estructura de carpetas y archivos del proyecto NestJS.

## 🗂️ Estructura de Carpetas

### 📂 `src/` - Código fuente principal

#### 📄 `main.ts`
**Propósito**: Punto de entrada de la aplicación NestJS
- Inicializa la aplicación
- Configura CORS, validación global, prefijos de rutas
- Inicia el servidor HTTP
- **No escribir lógica aquí**, solo configuración de bootstrap

#### 📄 `app.module.ts`
**Propósito**: Módulo raíz de la aplicación
- Importa y configura todos los módulos de la aplicación
- Configura módulos globales (ConfigModule, SupabaseModule)
- **No escribir lógica aquí**, solo importaciones y configuración

#### 📄 `app.controller.ts` y `app.service.ts`
**Propósito**: Controlador y servicio de ejemplo por defecto
- Puedes eliminarlos o usarlos como referencia
- `app.controller.ts`: Maneja las rutas HTTP
- `app.service.ts`: Contiene la lógica de negocio

---

### 📂 `src/config/` - Configuración de la aplicación

**Propósito**: Archivos de configuración centralizados

#### 📄 `app.config.ts`
- Define la estructura de configuración de la aplicación
- Mapea variables de entorno a objetos tipados
- Accesible mediante `ConfigService` en toda la app
- **No escribir lógica aquí**, solo mapeo de configuración

**Ejemplo de uso:**
```typescript
constructor(private configService: ConfigService) {
  const port = this.configService.get<number>('port');
}
```

---

### 📂 `src/constants/` - Constantes del proyecto

**Propósito**: Almacenar valores constantes reutilizables

#### 📄 `index.ts`
- Exporta todas las constantes del proyecto
- Valores que no cambian durante la ejecución
- **No escribir lógica aquí**, solo definiciones de constantes

**Ejemplo:**
```typescript
export const SUPABASE_CONFIG = {
  URL: process.env.SUPABASE_URL || '',
  // ...
} as const;
```

---

### 📂 `src/helpers/` - Funciones auxiliares y utilidades

**Propósito**: Funciones reutilizables y helpers

#### 📄 `index.ts`
- Punto de entrada para exportar todos los helpers
- Aquí SÍ se escribe lógica de funciones auxiliares
- Ejemplos: validación, formateo, transformación de datos, etc.

**Estructura recomendada:**
```
helpers/
├── index.ts              # Exporta todos los helpers
├── validation.helper.ts  # Funciones de validación
├── format.helper.ts      # Funciones de formateo
├── date.helper.ts        # Utilidades de fechas
└── response.helper.ts     # Formateo de respuestas HTTP
```

**Ejemplo de helper:**
```typescript
// helpers/validation.helper.ts
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
```

---

### 📂 `src/common/` - Elementos compartidos

**Propósito**: Componentes compartidos entre módulos

**Puede contener:**
- `guards/` - Guards de autenticación/autorización
- `interceptors/` - Interceptores (logging, transformación)
- `decorators/` - Decoradores personalizados
- `filters/` - Filtros de excepciones
- `pipes/` - Pipes personalizados
- `dto/` - DTOs compartidos entre módulos

**Ejemplo de estructura:**
```
common/
├── guards/
│   └── auth.guard.ts
├── interceptors/
│   └── logging.interceptor.ts
└── decorators/
    └── public.decorator.ts
```

---

### 📂 `src/modules/` - Módulos de funcionalidad

**Propósito**: Contiene los módulos de negocio de la aplicación

Cada módulo debe ser autocontenido y seguir la estructura:

```
modules/
└── nombre-modulo/
    ├── nombre-modulo.module.ts    # Define el módulo
    ├── nombre-modulo.controller.ts # Rutas HTTP
    ├── nombre-modulo.service.ts    # Lógica de negocio
    ├── nombre-modulo.dto.ts       # DTOs del módulo
    ├── entities/                   # Entidades (si usas TypeORM)
    └── README.md                   # Documentación del módulo
```

#### 📂 `src/modules/supabase/` - Módulo de Supabase

**Propósito**: Integración con Supabase

- **`supabase.module.ts`**: Define el módulo global de Supabase
- **`supabase.service.ts`**: Servicio que proporciona los clientes de Supabase
  - `getClient()`: Cliente con anon key (respeta RLS)
  - `getAdminClient()`: Cliente admin (bypass RLS)
- **`README.md`**: Documentación de uso

**Uso en otros módulos:**
```typescript
constructor(private supabaseService: SupabaseService) {
  const client = this.supabaseService.getClient();
}
```

---

### 📂 `test/` - Pruebas end-to-end

**Propósito**: Pruebas de integración E2E
- `app.e2e-spec.ts`: Pruebas E2E de la aplicación

---

## 🔄 Flujo de la Aplicación

1. **`main.ts`** → Inicia la aplicación
2. **`app.module.ts`** → Carga módulos y configuración
3. **`ConfigModule`** → Carga variables de entorno desde `.env`
4. **`SupabaseModule`** → Inicializa clientes de Supabase
5. **Módulos de negocio** → Implementan la funcionalidad

---

## ✅ Reglas de Organización

### ❌ NO escribir lógica en:
- `main.ts` - Solo configuración de bootstrap
- `app.module.ts` - Solo importaciones
- `config/` - Solo mapeo de configuración
- `constants/` - Solo definiciones

### ✅ SÍ escribir lógica en:
- `helpers/` - Funciones auxiliares
- `modules/*/service.ts` - Lógica de negocio
- `modules/*/controller.ts` - Manejo de rutas HTTP
- `common/guards/`, `common/interceptors/` - Lógica de guards/interceptores

---

## 🚀 Próximos Pasos

1. Crear módulos de negocio en `src/modules/`
2. Agregar helpers reutilizables en `src/helpers/`
3. Crear guards/interceptores en `src/common/` según necesidad
4. Definir constantes en `src/constants/` cuando sea necesario

