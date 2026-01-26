# COLLISION PRO - Frontend

Sistema de Gestión de Reparaciones de Vehículos

## ⚠️ MODO DESARROLLO ACTIVO

**IMPORTANTE:** El sistema está configurado en modo desarrollo sin autenticación real. El login está simulado para poder revisar el frontend sin necesidad del backend.

### Credenciales de Prueba (Simuladas)
- **Administrador**: admin@collisionpro.com / password
- **Asesor**: asesor1@collisionpro.com / password

El sistema automáticamente creará un usuario mock si accedes directamente sin login.

## Tecnologías

- **React 18** con TypeScript
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **React Query (TanStack Query)** - Gestión de estado del servidor
- **React Hook Form + Zod** - Formularios y validación
- **Zustand** - Estado global
- **React Router** - Navegación
- **Lucide React** - Iconos
- **React Hot Toast** - Notificaciones

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El sistema iniciará en modo desarrollo y podrás navegar sin necesidad de autenticación real.

## Build

```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── components/     # Componentes reutilizables (Atomic Design)
├── pages/          # Páginas de la aplicación
├── hooks/          # Custom hooks
├── services/       # Servicios API
├── types/          # Tipos TypeScript
├── schemas/        # Schemas Zod para validación
├── store/          # Estado global (Zustand)
├── routes/         # Configuración de rutas
├── utils/          # Utilidades
└── styles/         # Estilos globales
```

## Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```
VITE_API_URL=http://localhost:3000/api
VITE_AMT_API_URL=https://api.amt.gob.ec
```

## Notas de Desarrollo

- El login está **simulado** - no hace llamadas reales al API
- Las rutas protegidas están **deshabilitadas** temporalmente
- Se crea automáticamente un usuario mock si accedes sin login
- Para activar el login real, busca los comentarios `// TEMPORAL:` en el código

## Credenciales de Prueba

- **Administrador**: admin@collisionpro.com /   
- **Asesor**: asesor1@collisionpro.com / password

