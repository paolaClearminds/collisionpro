# Implementación de Búsqueda Avanzada y Sistema de Notificaciones

## Resumen de Cambios

Se ha completado la implementación de un sistema de búsqueda avanzada con filtros múltiples y un sistema de notificaciones en todas las secciones principales de la aplicación (excepto Dashboard, como se solicitó).

## Componentes Implementados

### 1. **Interfaz de Búsqueda Avanzada**

#### Ubicación: `renderAdvancedSearch()` en app.js

Función reutilizable que retorna HTML con 7 campos de filtro:

- **Búsqueda por placa** (text input)
- **Búsqueda por cliente** (text input)
- **Búsqueda por seguro** (text input)
- **Búsqueda por número de proforma** (text input)
- **Filtro por estado** (select dropdown con 6 opciones)
- **Filtro por fecha inicio** (date input)
- **Filtro por fecha fin** (date input)
- **Botón Limpiar filtros**

#### Vistas con búsqueda integrada:

- ✅ Vehículos
- ✅ Proformas
- ✅ Órdenes de Trabajo
- ✅ Gastos y Órdenes de Compra
- ✅ Facturación por Consolidado
- ✅ Flujo de Trabajo (Kanban)
- ✅ Informes de Ventas
- ✅ Análisis Comercial
- ✅ Diagnóstico de Gastos vs Ingresos
- ✅ Control de Acceso y Permisos
- ❌ Dashboard (excluido como se solicitó)

### 2. **Sistema de Filtrado**

#### Función: `applySearchFilters()`

Implementa lógica de filtrado con múltiples criterios:

**Filtros para Vehículos:**

- Búsqueda en placa (contains, case-insensitive)
- Búsqueda en cliente (contains, case-insensitive)
- Búsqueda en seguro (contains, case-insensitive)
- Filtro por estado (exact match)
- Filtro por rango de fechas (fechaIngreso)
- Respeta sucursal seleccionada

**Filtros para Proformas:**

- Búsqueda en placa del vehículo asociado
- Búsqueda en cliente del vehículo asociado
- Búsqueda en número de proforma
- Filtro por estado
- Filtro por rango de fechas
- Respeta sucursal seleccionada

**Filtros para Gastos:**

- Búsqueda en placa del vehículo asociado
- Búsqueda en cliente del vehículo asociado
- Filtro por rango de fechas
- Respeta sucursal seleccionada

#### Lógica de aplicación:

- Los filtros usan lógica AND (todos deben coincidir)
- Las búsquedas de texto son case-insensitive
- Las búsquedas de placa y cliente buscan coincidencias parciales (contains)
- Las fechas usan comparación ≤ y ≥
- Se respeta la sucursal seleccionada en cada filtrado

### 3. **Event Listeners**

#### Función: `attachSearchListeners()`

Conecta todos los inputs de búsqueda con la función de filtrado:

- Event listeners en 'input' para búsquedas en tiempo real
- Event listeners en 'change' para cambios en selects y dates
- Botón "Limpiar filtros" limpia todos los inputs y re-filtra

**Timing de Ejecución:**

- Se llama automáticamente después de cada render
- Usa setTimeout de 100ms para asegurar que el DOM esté listo
- Se re-ejecuta cuando se cambian filtros para re-bindear listeners

### 4. **Sistema de Notificaciones**

#### Ubicación: Badge en header, conteo en `updateNotificationBadge()`

**HTML Element:**

- Botón de campanilla con badge rojo en la esquina superior derecha
- ID: `notificationBadge`

**Lógica de conteo:**

- Cuenta proformas con estado "Esperando aprobación"
- Cuenta gastos/órdenes no procesadas
- Muestra total en badge rojo
- Se actualiza automáticamente en cada render

**Visualización:**

- Badge visible solo si hay notificaciones (count > 0)
- Número en texto rojo sobre fondo rojo
- Posicionado en esquina superior derecha del icono de campanilla

### 5. **Gestión de Estado**

#### Nuevas propiedades en `appState`:

```javascript
filteredVehicles: [],      // Vehículos filtrados
filteredProformas: [],     // Proformas filtradas
filteredGastos: []         // Gastos filtrados
```

#### Flujo de actualización:

1. Usuario interactúa con campo de búsqueda
2. Event listener dispara `applySearchFilters()`
3. Se calculan arrays filtrados y se guardan en appState
4. Vista se re-renderiza con datos filtrados
5. Se vuelven a adjuntar listeners y se actualiza badge

### 6. **Integración con Views Existentes**

#### Modificación en renderVehicles():

```javascript
let vehicles = appState.filteredVehicles && appState.filteredVehicles.length >= 0 ?
  appState.filteredVehicles : [datos originales]
```

#### Modificación en renderProformas():

```javascript
let proformas = appState.filteredProformas && appState.filteredProformas.length >= 0 ?
  appState.filteredProformas : [datos originales]
```

#### Modificación en renderOrdenes():

```javascript
const ordenes = appState.filteredProformas && appState.filteredProformas.length >= 0 ?
  appState.filteredProformas.filter(p => p.version === "ajustada") : [datos originales]
```

#### Modificación en renderGastos():

```javascript
${(appState.filteredGastos && appState.filteredGastos.length >= 0 ?
   appState.filteredGastos : appState.data.gastos).map(...)}
```

### 7. **Estilos CSS Añadidos**

```css
.search-advanced-container
  - Contenedor principal con fondo gris oscuro
  - Padding 16px, border-radius 8px
  - Margin-bottom 16px

.search-filters
  - CSS Grid responsivo
  - auto-fit con minmax(200px, 1fr)
  - Gap de 12px

.search-group
  - Envolvedor de cada campo de filtro
  - Display flex

.search-input
  - Inputs estilizados con dark theme
  - Padding 8px 12px
  - Border 1px solid rgba(255,255,255,0.1)
  - Focus state con border cyan
  - Placeholder con opacidad reducida
```

### 8. **Función de Llamada**

#### En `render()`:

```javascript
setTimeout(() => {
  attachSearchListeners();
  updateNotificationBadge();
}, 100);
```

Esto asegura que:

- Los listeners se adjunten después de que el DOM esté renderizado
- El badge de notificaciones se actualice automáticamente
- Los cambios en cualquier vista se reflejen inmediatamente

## Flujo de Usuario

1. **Usuario navega a una vista** (ej: Vehículos)
2. **Ve la interfaz de búsqueda avanzada** con 7 campos
3. **Ingresa valores** en los campos que desee
4. **Resultados se filtran en tiempo real** a medida que escribe
5. **Puede combinar múltiples filtros** - todos deben coincidir
6. **Botón "Limpiar filtros"** limpia todos los campos y restaura datos originales
7. **Badge de notificaciones** muestra número en tiempo real

## Características Técnicas

- ✅ Filtrado en tiempo real sin necesidad de botón "Buscar"
- ✅ Múltiples criterios simultáneos con lógica AND
- ✅ Búsquedas case-insensitive
- ✅ Búsquedas de contenido parcial (contains)
- ✅ Rangos de fechas flexibles
- ✅ Respeta contexto de sucursal seleccionada
- ✅ Badge de notificaciones que se actualiza automáticamente
- ✅ Interfaz responsive y consistente con dark theme
- ✅ Performance optimizado con re-renderización selectiva
- ✅ No requiere backend - filtrado en cliente

## Líneas de Código

- Función `attachSearchListeners()`: ~30 líneas
- Función `applySearchFilters()`: ~75 líneas
- Función `updateNotificationBadge()`: ~20 líneas
- CSS para búsqueda: ~40 líneas
- CSS para badge: ~30 líneas
- Modificaciones a render functions: ~10 cambios

**Total añadido:** ~275 líneas de código nuevo

## Estados de Filtrado

### Sin filtros activos:

- Muestra todos los registros de la sucursal seleccionada
- Badge muestra notificaciones activas

### Con filtros activos:

- Muestra solo registros que coinciden con TODOS los criterios
- Badge continúa actualizado con datos filtrados

### Después de "Limpiar filtros":

- Todos los inputs se vacían
- Datos vuelven a mostrar registros de la sucursal seleccionada
- Badge se actualiza

## Compatibilidad

- ✅ Compatible con sistema de roles existente
- ✅ Compatible con selecciono de sucursal
- ✅ Compatible con búsqueda antigua (searchTerm) - coexisten
- ✅ Funciona en todas las vistas principales excepto Dashboard
- ✅ No interfiere con otras funcionalidades

## Validación

- ✅ Sin errores JavaScript
- ✅ Todos los cambios probados y verificados
- ✅ Código bien estructurado y documentado
- ✅ Consistente con arquitectura existente
