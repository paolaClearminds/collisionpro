# WIREFRAMES DEL SISTEMA COLLISION PRO
## Descripción Detallada por Módulos

---

## MÓDULO 1: AUTENTICACIÓN Y CONTROL DE ACCESO

### Wireframe 1.1: Pantalla de Login
La pantalla de login presenta un diseño centrado y minimalista. En la parte superior se encuentra el logo de COLLISION PRO con el icono de vehículo y el texto del sistema. El formulario de login está centrado verticalmente en la pantalla, con dos campos de entrada: uno para el usuario (email o nombre de usuario) y otro para la contraseña con opción de mostrar/ocultar. Debajo de los campos hay un botón principal "Iniciar Sesión" que ocupa todo el ancho del formulario. En la parte inferior del formulario hay un enlace de texto pequeño para "¿Olvidaste tu contraseña?" y un mensaje de error que aparece debajo del formulario en caso de credenciales incorrectas. El fondo es de color sólido con un diseño limpio que mantiene el enfoque en el formulario.

### Wireframe 1.2: Pantalla de Recuperación de Contraseña
Esta pantalla muestra un formulario simple con un campo de entrada para el email del usuario. Incluye un botón "Enviar enlace de recuperación" y un enlace para volver al login. El diseño mantiene la consistencia visual con la pantalla de login, mostrando el logo en la parte superior y un mensaje informativo que explica que se enviará un enlace al correo electrónico para restablecer la contraseña.

---

## MÓDULO 2: DASHBOARD

### Wireframe 2.1: Vista Principal del Dashboard
El dashboard presenta una estructura de cuadrícula con múltiples tarjetas de información. En la parte superior hay un encabezado con el título "Dashboard" y un selector de rango de fechas (hoy, esta semana, este mes, personalizado). La primera fila contiene cuatro tarjetas de métricas principales: "Vehículos en Taller" con un número grande y un icono, "Proformas Pendientes" con contador, "Órdenes Activas" y "Facturación del Mes" con el monto total. Debajo hay dos gráficos lado a lado: un gráfico de barras mostrando "Vehículos por Estado" y un gráfico de líneas con "Tendencia de Ingresos" del último mes. En la parte inferior hay una tabla con "Vehículos Recientes" que muestra las últimas 10 entradas con columnas para placa, cliente, estado, sucursal y fecha de ingreso. Cada tarjeta tiene un borde sutil y sombra ligera para dar profundidad.

### Wireframe 2.2: Dashboard con Filtros Avanzados
Esta variante del dashboard incluye un panel lateral izquierdo con filtros expandibles. Los filtros incluyen: selector de sucursal (todas, Quito Norte, Quito Sur, Guayaquil), rango de fechas con calendarios, filtro por estado de vehículo (checkboxes), y filtro por tipo de seguro. El contenido principal se ajusta al ancho disponible mostrando las mismas métricas y gráficos pero con los datos filtrados aplicados. Un botón "Aplicar Filtros" está ubicado en la parte inferior del panel de filtros.

---

## MÓDULO 3: GESTIÓN DE VEHÍCULOS

### Wireframe 3.1: Lista de Vehículos
La vista de lista de vehículos muestra una tabla con las siguientes columnas: Placa, Marca/Modelo, Cliente, Seguro, Estado (con badge de color), Sucursal, Fecha Ingreso y Acciones (iconos de ver, editar, eliminar). En la parte superior hay una barra de búsqueda con placeholder "Buscar por placa, cliente o seguro" y botones de filtro rápido por estado. A la derecha hay un botón primario "Nuevo Vehículo" con icono de más. La tabla tiene paginación en la parte inferior con opciones de mostrar 10, 25, 50 o 100 registros por página. Cada fila es clickeable para ver detalles.

### Wireframe 3.2: Formulario de Registro de Vehículo
El formulario está dividido en pestañas horizontales: "Datos del Vehículo", "Datos del Cliente", "Datos del Seguro", "Ficha Técnica", "Multimedia" y "Archivos del Seguro". La primera pestaña contiene campos para: Placa (con validación), Marca, Modelo, Año, Color, Sucursal (selector), Fecha de Ingreso (calendario), y Descripción de Daños (área de texto grande). Cada campo tiene su etiqueta y validación visual. En la parte inferior hay botones "Cancelar" y "Guardar" alineados a la derecha.

### Wireframe 3.3: Ficha Técnica del Vehículo
Esta sección del formulario muestra un diagrama visual del vehículo visto desde arriba con checkboxes en cada parte del vehículo (parachoques delantero, parachoques trasero, guardafangos, puertas, capó, maletero, etc.). A la derecha del diagrama hay una lista de "Partes Afectadas Seleccionadas" que se actualiza dinámicamente. Debajo hay un área de texto para "Bitácora de Llegada" con campos estructurados: Radio (funciona/no funciona), Llantas (estado), Documentos (completos/incompletos), y un campo de texto libre para observaciones adicionales.

### Wireframe 3.4: Carga de Multimedia
Esta vista muestra una galería de imágenes en cuadrícula con capacidad para hasta 15 fotografías. Cada imagen tiene un botón de eliminación en la esquina superior derecha. Hay un botón grande "Agregar Fotos" que permite selección múltiple. Debajo de las fotos hay una sección para videos con hasta 3 slots, cada uno mostrando una miniatura del video con controles de reproducción y opción de eliminar. Un indicador muestra "X/15 fotos" y "X/3 videos" para mostrar el progreso.

### Wireframe 3.5: Vista Detallada del Vehículo
Esta vista muestra toda la información del vehículo en un diseño de una sola columna con secciones colapsables. La parte superior tiene una imagen destacada del vehículo y datos principales en tarjetas: Placa, Estado (badge grande), Cliente, Seguro, Sucursal. Debajo hay pestañas para: "Información General", "Proformas", "Órdenes de Trabajo", "Gastos", "Historial de Estados" y "Multimedia". Cada pestaña muestra la información relevante en formato de lista o tabla. Hay botones de acción flotantes en la esquina inferior derecha para "Editar", "Cambiar Estado" y "Eliminar".

---

## MÓDULO 4: PROFORMAS

### Wireframe 4.1: Lista de Proformas
La vista muestra una tabla con columnas: Número de Proforma, Placa, Cliente, Seguro, Estado (Pendiente/Enviado a Seguro/Procesado/Rechazado), Versión (Original/Ajustada), Monto Total, Fecha Creación y Acciones. En la parte superior hay filtros: búsqueda por número o placa, filtro por estado, filtro por sucursal, y rango de fechas. Un botón "Nueva Proforma" está ubicado a la derecha. Cada fila tiene un color de fondo sutil diferente según el estado. La tabla es ordenable por cada columna.

### Wireframe 4.2: Formulario de Creación de Proforma
El formulario está dividido en dos columnas. La columna izquierda (70% del ancho) contiene: selector de vehículo (con búsqueda), información del vehículo y cliente en una tarjeta, y una tabla de items con columnas: Descripción, Cantidad, Precio Unitario, Descuento (%), Subtotal. Hay un botón "Agregar Item" que abre un modal. Cada fila de item tiene botones de editar y eliminar. La columna derecha (30% del ancho) muestra un resumen con: Subtotal, Descuentos, IVA (si aplica), y Total en una tarjeta destacada. En la parte inferior hay botones "Guardar Borrador", "Guardar y Enviar a Seguro" y "Cancelar".

### Wireframe 4.3: Modal de Agregar Item a Proforma
El modal tiene un título "Agregar Item" y campos para: Tipo de Item (selector: Mano de Obra, Repuesto, Material, TFT), Descripción (área de texto), Cantidad (número), Precio Unitario (número con formato de moneda), y Descuento % (número). Hay un cálculo automático del subtotal que se muestra en tiempo real. Los botones del modal son "Agregar" y "Cancelar".

### Wireframe 4.4: Vista de Detalle de Proforma
Esta vista muestra la proforma completa en formato de documento. En la parte superior hay información del encabezado: número de proforma, fecha, datos del vehículo, cliente y seguro. En el centro hay una tabla con todos los items detallados. En la parte inferior hay los totales y un área de observaciones. Hay botones de acción: "Descargar PDF", "Descargar Excel", "Crear Versión Ajustada", "Enviar a Seguro", "Eliminar" y "Editar". Si existe una versión ajustada, se muestra un banner indicando "Versión Ajustada Disponible" con enlace para verla.

### Wireframe 4.5: Comparación de Versiones (Original vs Ajustada)
Esta vista muestra dos columnas lado a lado. La columna izquierda muestra la "Proforma Original" y la derecha la "Proforma Ajustada". Cada columna tiene su propia tabla de items. Los items que fueron modificados o eliminados están resaltados con colores diferentes (amarillo para modificados, rojo para eliminados, verde para nuevos). En la parte inferior de cada columna se muestra el total correspondiente. Hay un indicador visual de la diferencia de montos entre ambas versiones.

---

## MÓDULO 5: ÓRDENES DE TRABAJO

### Wireframe 5.1: Lista de Órdenes de Trabajo
La tabla muestra columnas: Número de Orden, Placa, Cliente, Proforma Origen, Estado, Fecha Creación, Monto Total y Acciones. Los filtros incluyen: búsqueda, filtro por estado, filtro por sucursal, y rango de fechas. Un botón "Nueva Orden" permite crear órdenes desde cero o desde proformas. Cada fila tiene un indicador visual del estado con colores.

### Wireframe 5.2: Formulario de Creación de Orden desde Proforma
Esta vista muestra en la parte superior la información de la proforma seleccionada con un resumen. Debajo hay una tabla editable de items donde cada fila tiene checkboxes para seleccionar qué items incluir en la orden, campos editables para ajustar precios y cantidades, y opción de eliminar items. Los items no seleccionados aparecen atenuados. En la parte inferior hay una sección para "Archivos Adjuntos" con capacidad para cargar 5-7 archivos. Cada archivo muestra su nombre, tamaño, y botón de eliminar. Un botón "Agregar Archivos" permite selección múltiple. Los botones de acción son "Guardar Orden", "Guardar y Enviar" y "Cancelar".

### Wireframe 5.3: Gestión de Archivos de la Orden
Esta vista muestra una lista de archivos cargados en tarjetas. Cada tarjeta muestra: icono del tipo de archivo, nombre del archivo, tamaño, fecha de carga, y botones de descargar y eliminar. Hay un área de "Arrastrar y Soltar" para cargar nuevos archivos, o un botón "Seleccionar Archivos" que abre el explorador. Un contador muestra "X/7 archivos" para indicar el límite. Los archivos están categorizados visualmente: archivos del seguro, fotografías, documentos, etc.

### Wireframe 5.4: Vista Detallada de Orden de Trabajo
Similar a la vista de proforma, muestra toda la información de la orden en formato de documento. Incluye: encabezado con datos, tabla de items, totales, sección de archivos adjuntos (con preview de imágenes y lista de documentos), y botones de acción: "Descargar PDF", "Descargar Excel", "Editar", "Eliminar", "Cambiar Estado". Si hay archivos del seguro asociados, se muestra una sección especial destacada.

---

## MÓDULO 6: GASTOS Y COMPRAS

### Wireframe 6.1: Lista de Gastos
La tabla muestra: Número de Orden de Compra, Placa (si está vinculado), Proveedor/Trabajador, Tipo (Material/Repuesto/Mano de Obra/TFT), Monto, Fecha, Estado (Pendiente/Pagado) y Acciones. Los filtros incluyen: búsqueda, filtro por tipo, filtro por proveedor, rango de fechas, y filtro por vehículo. Un botón "Nuevo Gasto" está en la parte superior derecha. Hay un resumen en la parte superior mostrando "Total del Período" y "Gastos Pendientes".

### Wireframe 6.2: Formulario de Registro de Gasto
El formulario tiene campos para: Tipo de Gasto (selector con las 4 opciones), Vehículo (selector con búsqueda, opcional), Proveedor/Trabajador (campo de texto con autocompletado), Descripción (área de texto), Fecha (calendario), y una tabla de items con: Descripción del Item, Cantidad, Precio Unitario, Subtotal. Botón "Agregar Item" para agregar más líneas. En la parte inferior se muestra el total calculado automáticamente. Botones "Guardar", "Guardar y Marcar como Pagado" y "Cancelar". Si el gasto está vinculado a un vehículo, se muestra información del vehículo en una tarjeta lateral.

### Wireframe 6.3: Vista de Detalle de Gasto
Muestra toda la información del gasto en formato de documento: datos del proveedor, items detallados, totales, estado de pago, y si está vinculado a un vehículo, información del vehículo. Botones de acción: "Descargar PDF", "Descargar Excel", "Editar", "Marcar como Pagado", "Eliminar". Si hay documentos adjuntos (facturas, recibos), se muestran en una sección con preview.

---

## MÓDULO 7: FACTURACIÓN

### Wireframe 7.1: Lista de Facturas
La tabla muestra: Número de Factura, Placa, Cliente, Fecha Emisión, Monto Total, Estado (Borrador/Emitida/Anulada), SRI (número de autorización si está emitida) y Acciones. Filtros: búsqueda, estado, rango de fechas, sucursal. Botón "Nueva Factura" en la parte superior. Un resumen muestra "Facturación del Mes" y "Facturas Pendientes de Emisión".

### Wireframe 7.2: Formulario de Creación de Factura
El formulario permite seleccionar un vehículo que tenga orden de trabajo completada. Una vez seleccionado, muestra automáticamente los items consolidados: "Mano de Obra" (consolidado de enderezada + pintura), "Repuestos" (consolidado), "Insumos/TFT" (consolidado). Cada consolidado muestra el total pero permite expandir para ver el detalle. Campos adicionales: Fecha de emisión, Forma de pago, Observaciones. En la parte inferior hay opciones para "Guardar Borrador", "Emitir Factura Electrónica" y "Cancelar". Si la factura está lista para emitir, se muestra un banner informativo sobre la facturación electrónica.

### Wireframe 7.3: Vista de Factura Electrónica
Muestra la factura en el formato oficial de facturación electrónica ecuatoriana. Incluye: encabezado con datos de la empresa, datos del cliente, tabla de items consolidados, totales (subtotal, IVA, total), información del SRI (número de autorización, clave de acceso, fecha de autorización), y código QR para verificación. Botones: "Descargar PDF", "Enviar por Email", "Reimprimir", "Anular Factura" (si aplica).

---

## MÓDULO 8: FLUJO DE TRABAJO (KANBAN)

### Wireframe 8.1: Vista Kanban Principal
Esta es la vista tipo "carrerita de autos". La pantalla está dividida en columnas verticales, cada una representando una etapa del proceso: "Recepción", "Proforma", "Ajuste", "Orden de Reparación", "Enderezado", "Pintura", "Esperando Repuestos", "Control de Calidad", "Listo para Entrega". Cada columna tiene un encabezado con el nombre de la etapa y un contador de vehículos entre paréntesis. Dentro de cada columna hay tarjetas (cards) representando vehículos, cada una mostrando: miniatura de foto del vehículo, placa, cliente, y estado. Las tarjetas son arrastrables (drag & drop) entre columnas. Al hacer clic en una tarjeta se abre el detalle del vehículo. Hay un botón de filtro en la parte superior para filtrar por sucursal.

### Wireframe 8.2: Vista Kanban con Detalle Expandido
Similar a la anterior, pero cuando se hace clic en una tarjeta, se expande un panel lateral derecho mostrando información detallada del vehículo: foto grande, datos del cliente, seguro, proforma asociada, orden de trabajo, y botones de acción rápida. El panel se puede cerrar haciendo clic fuera o en un botón X. Las tarjetas tienen colores diferentes según la urgencia o tiempo en la etapa (verde: normal, amarillo: atención, rojo: urgente).

### Wireframe 8.3: Configuración de Etapas del Kanban
Esta vista permite a los administradores personalizar las etapas del kanban. Muestra una lista de etapas actuales con opción de reordenar (arrastrar), editar nombre, cambiar color, y eliminar. Un botón "Agregar Etapa" permite crear nuevas etapas personalizadas. Hay opciones para activar/desactivar etapas sin eliminarlas.

---

## MÓDULO 9: INFORMES

### Wireframe 9.1: Panel de Informes
La vista muestra un menú de informes disponibles en formato de tarjetas o lista. Cada informe tiene: icono, nombre, descripción breve, y botón "Generar". Los informes disponibles son: "Informe por Sucursal", "Informe General", "Informe de Facturación", "Informe de Gastos", "Análisis Comercial", "Diagnóstico de Rentabilidad". En la parte superior hay filtros globales: rango de fechas, sucursal, y tipo de informe.

### Wireframe 9.2: Configuración de Informe por Sucursal
Esta vista permite configurar los parámetros del informe. Incluye: selector de sucursal, rango de fechas (mes/año o personalizado), y checkboxes para seleccionar qué columnas incluir: Placa, Color, Seguro, Nombre del Cliente, Nombre del Bróker, Mano de Obra Vendida, Repuestos Vendidos, TFT Vendido, Total. Un preview de la tabla se muestra en la parte inferior. Botones: "Generar Informe", "Exportar a Excel", "Exportar a PDF", "Cancelar".

### Wireframe 9.3: Vista de Informe Generado
Muestra el informe en formato de tabla con todas las columnas seleccionadas. Cada fila representa un vehículo facturado en el período. Al final de la tabla hay filas de totales por columna. En la parte superior hay información del informe: sucursal, período, fecha de generación. Botones de acción: "Exportar a Excel", "Exportar a PDF", "Imprimir", "Nuevo Informe".

### Wireframe 9.4: Análisis Comercial
Esta vista muestra gráficos y métricas: gráfico de barras con "Vehículos Reparados vs Negados", gráfico de pastel con distribución por estado, tabla con resumen mensual mostrando total de vehículos recibidos, reparados, facturados, negados, y en cada etapa. Filtros por mes/año y sucursal. Opción de comparar períodos (mes actual vs mes anterior).

---

## MÓDULO 10: DIAGNÓSTICO

### Wireframe 10.1: Vista de Diagnóstico por Vehículo
Esta vista permite seleccionar un vehículo (por placa o desde una lista) y muestra un análisis detallado de rentabilidad. La pantalla está dividida en dos secciones principales: "Ingresos" (izquierda) y "Gastos" (derecha). La sección de ingresos muestra: items de la factura con descripción, cantidad, precio unitario, y total. La sección de gastos muestra: items de órdenes de compra vinculadas con la misma estructura. En la parte inferior hay un resumen con: "Total Ingresos", "Total Gastos", "Diferencia" (con indicador de color: verde si es positiva, rojo si es negativa), y "Margen %". Cada item tiene un indicador visual si hay discrepancia significativa entre lo cobrado y lo gastado.

### Wireframe 10.2: Diagnóstico Detallado Item por Item
Esta vista muestra una tabla comparativa donde cada fila es un concepto (ej: "Guardafango delantero izquierdo"). Las columnas son: Concepto, Precio Cobrado, Precio Gastado, Diferencia, Margen %, y un indicador visual (semáforo: verde/amarillo/rojo). Los items con diferencias grandes están resaltados. Hay opción de filtrar por tipo (Mano de Obra, Repuestos, TFT) y ordenar por diferencia o margen.

### Wireframe 10.3: Reporte de Diagnóstico Consolidado
Muestra un resumen de todos los vehículos facturados en un período con sus diagnósticos. Tabla con columnas: Placa, Cliente, Total Ingresos, Total Gastos, Diferencia, Margen %, y un indicador de rentabilidad. Filtros por sucursal, rango de fechas, y rango de margen. Opción de exportar el reporte completo a Excel o PDF.

---

## MÓDULO 11: ACCESO Y PERMISOS

### Wireframe 11.1: Lista de Usuarios
Tabla con columnas: Nombre, Email, Rol (Administrador/Asesor), Sucursal (si es asesor), Estado (Activo/Inactivo), Último Acceso, y Acciones (editar, eliminar, cambiar contraseña). Botón "Nuevo Usuario" en la parte superior. Filtros por rol y sucursal. Cada fila muestra un avatar o iniciales del usuario.

### Wireframe 11.2: Formulario de Creación/Edición de Usuario
Formulario con campos: Nombre completo, Email, Rol (selector: Administrador o Asesor), Sucursal (selector, solo visible si el rol es Asesor), Contraseña (solo en creación, con validación de fortaleza), Confirmar Contraseña, Estado (Activo/Inactivo). Si es edición, hay una sección adicional "Permisos Específicos" con checkboxes para funciones específicas (ver facturación, editar proformas, etc.). Botones "Guardar" y "Cancelar".

### Wireframe 11.3: Perfil de Usuario
Vista que muestra la información del usuario logueado: foto de perfil (con opción de cambiar), nombre, email, rol, sucursal, fecha de registro, y estadísticas de uso (último acceso, cantidad de vehículos gestionados, etc.). Pestañas para: "Información Personal", "Cambiar Contraseña", "Preferencias" (tema, notificaciones), y "Actividad Reciente". Botones para editar información y cambiar contraseña.

### Wireframe 11.4: Configuración de Permisos por Rol
Vista de administración que muestra una matriz de permisos. Filas representan funciones del sistema (Gestión de Vehículos, Proformas, Órdenes de Trabajo, Facturación, Informes, etc.) y columnas representan roles (Administrador, Asesor, Supervisor, etc.). Cada intersección tiene un checkbox para habilitar/deshabilitar el permiso. Hay botones para "Guardar Cambios" y "Restaurar Valores por Defecto".

---

## COMPONENTES COMPARTIDOS

### Wireframe C.1: Header Global
El header está fijo en la parte superior de todas las pantallas. Contiene: logo de COLLISION PRO a la izquierda, selector de sucursal en el centro (si el usuario tiene acceso a múltiples sucursales), icono de notificaciones con badge de contador, y en la parte derecha información del usuario (avatar, nombre, rol) con menú desplegable que incluye: "Mi Perfil", "Configuración", "Cerrar Sesión". El header tiene una altura fija y se mantiene visible al hacer scroll.

### Wireframe C.2: Sidebar de Navegación
El sidebar está fijo en el lado izquierdo con un ancho de aproximadamente 250px. Contiene botones de navegación verticales, cada uno con: icono, texto del módulo, y un indicador de estado activo (resaltado). Los módulos visibles dependen del rol del usuario. El sidebar es colapsable con un botón de menú hamburguesa. Cuando está colapsado, solo muestra los iconos.

### Wireframe C.3: Modal Genérico
Los modales tienen un overlay oscuro semitransparente que cubre toda la pantalla. El modal en sí es una ventana centrada con: barra superior con título y botón de cerrar (X), contenido principal (variable según el propósito), y barra inferior con botones de acción (típicamente "Cancelar" a la izquierda y acción principal a la derecha). El modal tiene sombra y bordes redondeados. Es responsive y se adapta al contenido.

### Wireframe C.4: Notificaciones
Las notificaciones aparecen como tarjetas en la esquina superior derecha (o en un panel deslizable desde el icono de campana). Cada notificación muestra: icono según el tipo, título, mensaje breve, y timestamp. Las notificaciones se apilan verticalmente y desaparecen automáticamente después de unos segundos o pueden cerrarse manualmente. Hay un botón "Marcar todas como leídas" y un enlace "Ver todas" que lleva a una página de historial de notificaciones.

---

## RESUMEN DE WIREFRAMES POR MÓDULO

- **Módulo 1 - Autenticación**: 2 wireframes
- **Módulo 2 - Dashboard**: 2 wireframes
- **Módulo 3 - Vehículos**: 5 wireframes
- **Módulo 4 - Proformas**: 5 wireframes
- **Módulo 5 - Órdenes de Trabajo**: 4 wireframes
- **Módulo 6 - Gastos y Compras**: 3 wireframes
- **Módulo 7 - Facturación**: 3 wireframes
- **Módulo 8 - Flujo de Trabajo (Kanban)**: 3 wireframes
- **Módulo 9 - Informes**: 4 wireframes
- **Módulo 10 - Diagnóstico**: 3 wireframes
- **Módulo 11 - Acceso y Permisos**: 4 wireframes
- **Componentes Compartidos**: 4 wireframes

**TOTAL: 42 wireframes**

---

## NOTAS DE DISEÑO

- Todos los wireframes deben mantener consistencia en el uso de colores, tipografía y espaciado.
- Los formularios deben tener validación visual (campos requeridos marcados, mensajes de error claros).
- Las tablas deben ser ordenables y tener paginación cuando excedan 20-25 registros.
- Los botones de acción destructiva (eliminar, anular) deben tener confirmación mediante modal.
- Los estados deben tener códigos de color consistentes en todo el sistema.
- El sistema debe ser responsive, adaptándose a tablets y pantallas más pequeñas.
- Los iconos deben ser consistentes (se recomienda usar Lucide Icons como en el código actual).

