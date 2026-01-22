/* ============================================
   COLLISION PRO - Sistema de Gestión
   JavaScript Principal
   ============================================ */

// ============================================
// CONSTANTES DE ESTADOS
// ============================================
const PROFORMA_ESTADOS = {
  PENDIENTE: 'Pendiente',              // Default cuando se crea
  ENVIADO_SEGURO: 'Enviado a Seguro',  // Al descargar archivo
  PROCESADO: 'Procesado por Seguro',   // Aprobado → Crea Orden de Trabajo
  RECHAZADO: 'Rechazado'               // No procede
};

const VEHICULO_ESTADOS = {
  RECEPCION: 'Recepción',
  EN_PROFORMA: 'En Proforma',
  ESPERANDO_SEGURO: 'Esperando Seguro',
  ORDEN_GENERADA: 'Orden Generada',    // ← Nuevo estado intermedio
  EN_REPARACION: 'En Reparación',
  CONTROL_CALIDAD: 'Control de Calidad',
  LISTO_ENTREGA: 'Listo para Entrega',
  FACTURADO: 'Facturado',
  ENTREGADO: 'Entregado',
  NEGADO: 'Negado/Cancelado'
};

// ============================================
// DATOS INICIALES
// ============================================
const initialData = {
    vehicles: [
        {
            id: 1,
      placa: "PBX-1234",
      marca: "Toyota",
      modelo: "Corolla",
            anio: 2022,
      color: "Blanco",
      estado: VEHICULO_ESTADOS.EN_REPARACION,
      sucursal: "Quito Norte",
      fechaIngreso: "2024-01-15",
      cliente: {
        nombre: "Juan Pérez",
        cedula: "1712345678",
        telefono: "0991234567",
        email: "juan@email.com",
      },
      seguro: {
        nombre: "Seguros Equinoccial",
        poliza: "POL-2024-001",
        contacto: "María García",
        broker: "Broker ABC",
        telefonoSeguro: "022345678",
      },
            tieneSeguro: true,
      descripcionDanios:
        "Golpe frontal lado izquierdo, parachoque y guardafango afectados",
      bitacoraDetalle:
        "Radio: Funciona, Llantas: Buen estado, Documentos: Completos",
      fotos: ["foto1.jpg", "foto2.jpg"],
      videos: ["video1.mp4"],
      archivosSeguro: [],
        },
        {
            id: 2,
      placa: "GYE-5678",
      marca: "Chevrolet",
      modelo: "Sail",
            anio: 2021,
      color: "Gris",
      estado: VEHICULO_ESTADOS.EN_PROFORMA,
      sucursal: "Guayaquil",
      fechaIngreso: "2024-01-18",
      cliente: {
        nombre: "Ana Rodríguez",
        cedula: "0912345678",
        telefono: "0987654321",
        email: "ana@email.com",
      },
            seguro: null,
            tieneSeguro: false,
      descripcionDanios: "Puerta lateral derecha abollada",
      bitacoraDetalle: "",
      fotos: ["foto3.jpg"],
      videos: [],
      archivosSeguro: [],
        },
        {
            id: 3,
      placa: "PCH-9012",
      marca: "Kia",
      modelo: "Rio",
            anio: 2023,
      color: "Rojo",
      estado: VEHICULO_ESTADOS.ENTREGADO,
      sucursal: "Quito Sur",
      fechaIngreso: "2024-01-10",
      cliente: {
        nombre: "Carlos Mendoza",
        cedula: "1798765432",
        telefono: "0976543210",
        email: "carlos@email.com",
      },
      seguro: {
        nombre: "AIG Metropolitana",
        poliza: "POL-2024-002",
        contacto: "Pedro López",
        broker: "Broker XYZ",
        telefonoSeguro: "023456789",
      },
            tieneSeguro: true,
      descripcionDanios: "Colisión trasera, bumper y luces afectadas",
      bitacoraDetalle:
        "Radio: Funciona, Llantas: Desgaste normal, Luces: Todas funcionales",
      fotos: ["foto4.jpg", "foto5.jpg"],
      videos: ["video2.mp4"],
      archivosSeguro: [],
    },
    {
      id: 4,
      placa: "GYE-9999",
      marca: "Nissan",
      modelo: "Versa",
      anio: 2020,
      color: "Negro",
      estado: VEHICULO_ESTADOS.CONTROL_CALIDAD,
      sucursal: "Guayaquil",
      fechaIngreso: "2024-01-20",
      cliente: {
        nombre: "Roberto Sánchez",
        cedula: "0923456789",
        telefono: "0981234567",
        email: "roberto@email.com",
      },
      seguro: {
        nombre: "Seguros del Pacífico",
        poliza: "POL-2024-003",
        contacto: "Laura Martínez",
        broker: "Broker Pacific",
        telefonoSeguro: "024567890",
      },
      tieneSeguro: true,
      descripcionDanios: "Golpe lateral derecho, puerta y guardafango afectados",
      bitacoraDetalle: "Radio: No funciona, Llantas: Buen estado, Documentos: Completos",
      fotos: ["foto6.jpg", "foto7.jpg", "foto8.jpg"],
      videos: [],
      archivosSeguro: [],
    },
    {
      id: 5,
      placa: "QN-5555",
      marca: "Hyundai",
      modelo: "Elantra",
      anio: 2023,
      color: "Plateado",
      estado: VEHICULO_ESTADOS.RECEPCION,
      sucursal: "Quito Norte",
      fechaIngreso: "2024-01-22",
      cliente: {
        nombre: "María González",
        cedula: "1711122334",
        telefono: "0998765432",
        email: "maria.g@email.com",
      },
      seguro: {
        nombre: "Allianz Seguros",
        poliza: "POL-2024-004",
        contacto: "Diego Ramírez",
        broker: "Broker Alliance",
        telefonoSeguro: "023456789",
      },
      tieneSeguro: true,
      descripcionDanios: "Colisión frontal, guardafango izquierdo y luces dañadas",
      bitacoraDetalle: "Radio: Funciona, Llantas: Nuevas, Documentos: Completos",
      fotos: ["foto9.jpg", "foto10.jpg"],
      videos: ["video3.mp4"],
      archivosSeguro: [],
    },
    {
      id: 6,
      placa: "QS-7777",
      marca: "Mazda",
      modelo: "3",
      anio: 2022,
      color: "Rojo",
      estado: VEHICULO_ESTADOS.ENTREGADO,
      sucursal: "Quito Sur",
      fechaIngreso: "2024-01-05",
      cliente: {
        nombre: "Pedro Vásquez",
        cedula: "1799988877",
        telefono: "0971234567",
        email: "pedro.v@email.com",
      },
      seguro: {
        nombre: "Seguros Equinoccial",
        poliza: "POL-2024-005",
        contacto: "Patricia Torres",
        broker: "Broker ABC",
        telefonoSeguro: "022345678",
      },
      tieneSeguro: true,
      descripcionDanios: "Raspón trasero lateral izquierdo",
      bitacoraDetalle: "Radio: Funciona, Llantas: Buen estado, Documentos: Completos",
      fotos: ["foto11.jpg"],
      videos: [],
      archivosSeguro: [],
    },
    ],
    proformas: [
        {
            id: 1,
            vehiculoId: 1,
      placa: "PBX-1234",
      numero: "PRO-2024-001",
      fecha: "2024-01-16",
      version: "original",
      estado: PROFORMA_ESTADOS.ENVIADO_SEGURO,
            items: [
        {
          id: 1,
          descripcion: "Parachoque delantero",
          cantidad: 1,
          precioUnitario: 450,
          subtotal: 450,
        },
        {
          id: 2,
          descripcion: "Guardafango izquierdo",
          cantidad: 1,
          precioUnitario: 280,
          subtotal: 280,
        },
        {
          id: 3,
          descripcion: "Mano de obra enderezada",
          cantidad: 8,
          precioUnitario: 25,
          subtotal: 200,
        },
        {
          id: 4,
          descripcion: "Pintura completa frontal",
          cantidad: 1,
          precioUnitario: 350,
          subtotal: 350,
        },
            ],
            total: 1280,
      observaciones: "Daños por colisión frontal",
      creadoPor: { nombre: "María García", email: "maria@collisionpro.com" },
      fechaCreacion: "2024-01-16",
        },
        {
            id: 2,
            vehiculoId: 1,
      placa: "PBX-1234",
      numero: "PRO-2024-001-A",
      fecha: "2024-01-18",
      version: "ajustada",
      estado: PROFORMA_ESTADOS.PROCESADO,
            items: [
        {
          id: 1,
          descripcion: "Parachoque delantero",
          cantidad: 1,
          precioUnitario: 400,
          subtotal: 400,
        },
        {
          id: 2,
          descripcion: "Guardafango izquierdo",
          cantidad: 1,
          precioUnitario: 250,
          subtotal: 250,
        },
        {
          id: 3,
          descripcion: "Mano de obra enderezada",
          cantidad: 6,
          precioUnitario: 25,
          subtotal: 150,
        },
        {
          id: 4,
          descripcion: "Pintura completa frontal",
          cantidad: 1,
          precioUnitario: 300,
          subtotal: 300,
        },
            ],
            total: 1100,
      observaciones: "Ajustes realizados por el seguro",
      proformaOriginalId: 1,
      creadoPor: { nombre: "Carlos López", email: "carlos@collisionpro.com" },
      fechaCreacion: "2024-01-18",
        },
        {
            id: 3,
            vehiculoId: 3,
      placa: "PCH-9012",
      numero: "PRO-2024-002",
      fecha: "2024-01-11",
      version: "original",
      estado: PROFORMA_ESTADOS.PROCESADO,
            items: [
        {
          id: 1,
          descripcion: "Bumper trasero",
          cantidad: 1,
          precioUnitario: 380,
          subtotal: 380,
        },
        {
          id: 2,
          descripcion: "Luces traseras (par)",
          cantidad: 1,
          precioUnitario: 220,
          subtotal: 220,
        },
        {
          id: 3,
          descripcion: "Mano de obra",
          cantidad: 5,
          precioUnitario: 25,
          subtotal: 125,
        },
            ],
            total: 725,
      observaciones: "Reparación por colisión trasera",
      creadoPor: { nombre: "Ana Rodríguez", email: "ana@collisionpro.com" },
      fechaCreacion: "2024-01-11",
        },
        {
            id: 4,
            vehiculoId: 3,
      placa: "PCH-9012",
      numero: "PRO-2024-002-A",
      fecha: "2024-01-12",
      version: "ajustada",
      estado: PROFORMA_ESTADOS.PROCESADO,
            items: [
        {
          id: 1,
          descripcion: "Bumper trasero",
          cantidad: 1,
          precioUnitario: 350,
          subtotal: 350,
        },
        {
          id: 2,
          descripcion: "Luces traseras (par)",
          cantidad: 1,
          precioUnitario: 200,
          subtotal: 200,
        },
        {
          id: 3,
          descripcion: "Mano de obra",
          cantidad: 4,
          precioUnitario: 25,
          subtotal: 100,
        },
            ],
            total: 650,
      observaciones: "Aprobado por seguro",
      proformaOriginalId: 3,
      creadoPor: { nombre: "Ana Rodríguez", email: "ana@collisionpro.com" },
      fechaCreacion: "2024-01-12",
    },
    {
      id: 5,
      vehiculoId: 4,
      placa: "GYE-9999",
      numero: "PRO-2024-003",
      fecha: "2024-01-21",
      version: "original",
      estado: PROFORMA_ESTADOS.PENDIENTE,
      items: [
        {
          id: 1,
          descripcion: "Puerta lateral derecha",
          cantidad: 1,
          precioUnitario: 520,
          subtotal: 520,
        },
        {
          id: 2,
          descripcion: "Guardafango derecho",
          cantidad: 1,
          precioUnitario: 320,
          subtotal: 320,
        },
        {
          id: 3,
          descripcion: "Mano de obra enderezada",
          cantidad: 10,
          precioUnitario: 25,
          subtotal: 250,
        },
        {
          id: 4,
          descripcion: "Pintura lateral completa",
          cantidad: 1,
          precioUnitario: 420,
          subtotal: 420,
        },
      ],
      total: 1510,
      observaciones: "Daños por colisión lateral",
      creadoPor: { nombre: "Asesor Guayaquil", email: "asesor2@collisionpro.com" },
      fechaCreacion: "2024-01-21",
    },
    {
      id: 6,
      vehiculoId: 5,
      placa: "QN-5555",
      numero: "PRO-2024-004",
      fecha: "2024-01-23",
      version: "original",
      estado: PROFORMA_ESTADOS.ENVIADO_SEGURO,
      items: [
        {
          id: 1,
          descripcion: "Guardafango izquierdo",
          cantidad: 1,
          precioUnitario: 380,
          subtotal: 380,
        },
        {
          id: 2,
          descripcion: "Farol delantero izquierdo",
          cantidad: 1,
          precioUnitario: 280,
          subtotal: 280,
        },
        {
          id: 3,
          descripcion: "Mano de obra enderezada",
          cantidad: 7,
          precioUnitario: 25,
          subtotal: 175,
        },
        {
          id: 4,
          descripcion: "Pintura frontal izquierda",
          cantidad: 1,
          precioUnitario: 380,
          subtotal: 380,
        },
      ],
      total: 1215,
      observaciones: "Colisión frontal izquierda",
      creadoPor: { nombre: "Asesor Quito Norte", email: "asesor1@collisionpro.com" },
      fechaCreacion: "2024-01-23",
    },
    ],
    gastos: [
    {
      id: 1,
      vehiculoId: 1,
      placa: "PBX-1234",
      fecha: "2024-01-19",
      concepto: "Pintura automotriz blanca",
      monto: 85,
      tipo: "material",
      ordenCompra: "OC-001",
      proveedor: "Pinturas Express",
      trabajador: "",
    },
    {
      id: 2,
      vehiculoId: 1,
      placa: "PBX-1234",
      fecha: "2024-01-19",
      concepto: "Pago trabajador - enderezada",
      monto: 120,
      tipo: "mano_obra",
      ordenCompra: "OC-002",
      proveedor: "",
      trabajador: "Carlos Mendoza",
    },
    {
      id: 3,
      vehiculoId: 1,
      placa: "PBX-1234",
      fecha: "2024-01-20",
      concepto: "Parachoque genérico",
      monto: 180,
      tipo: "repuesto",
      ordenCompra: "OC-003",
      proveedor: "Repuestos del Valle",
      trabajador: "",
    },
    {
      id: 4,
      vehiculoId: 3,
      placa: "PCH-9012",
      fecha: "2024-01-13",
      concepto: "Bumper trasero genérico",
      monto: 150,
      tipo: "repuesto",
      ordenCompra: "OC-004",
      proveedor: "AutoRepuestos Quito",
      trabajador: "",
    },
    {
      id: 5,
      vehiculoId: 3,
      placa: "PCH-9012",
      fecha: "2024-01-14",
      concepto: "Pago pintura",
      monto: 80,
      tipo: "mano_obra",
      ordenCompra: "OC-005",
      proveedor: "",
      trabajador: "Miguel Torres",
    },
    {
      id: 6,
      vehiculoId: 1,
      placa: "PBX-1234",
      fecha: "2024-01-21",
      concepto: "Servicio de grúa - TFT",
      monto: 150,
      tipo: "tft",
      ordenCompra: "OC-006",
      proveedor: "Grúas Rápidas",
      trabajador: "",
    },
    {
      id: 7,
      vehiculoId: 4,
      placa: "GYE-9999",
      fecha: "2024-01-22",
      concepto: "Pintura lateral",
      monto: 95,
      tipo: "material",
      ordenCompra: "OC-007",
      proveedor: "Pinturas del Sur",
      trabajador: "",
    },
    {
      id: 8,
      vehiculoId: 5,
      placa: "QN-5555",
      fecha: "2024-01-24",
      concepto: "Guardafango genérico",
      monto: 220,
      tipo: "repuesto",
      ordenCompra: "OC-008",
      proveedor: "Repuestos del Norte",
      trabajador: "",
    },
  ],
  informes: [],
  usuarios: [
    {
      id: 1,
      nombre: "Administrador",
      email: "admin@collisionpro.com",
      rol: "administrador",
      sucursales: ["Todas"],
      activo: true,
    },
    {
      id: 2,
      nombre: "Asesor Quito Norte",
      email: "asesor1@collisionpro.com",
      rol: "asesor",
      sucursales: ["Quito Norte"],
      activo: true,
    },
    {
      id: 3,
      nombre: "Asesor Guayaquil",
      email: "asesor2@collisionpro.com",
      rol: "asesor",
      sucursales: ["Guayaquil"],
      activo: true,
    },
  ],
  facturas: [],
};

// ============================================
// ESTADO DE LA APLICACIÓN
// ============================================
let appState = {
    data: JSON.parse(JSON.stringify(initialData)),
  currentView: "dashboard",
  selectedSucursal: "Todas",
    selectedVehicle: null,
    selectedProforma: null,
  searchTerm: "",
  usuarioLogueado: null,
  isLoggedIn: false,
  filteredVehicles: null,
  filteredProformas: null,
  filteredGastos: null,
};

// ============================================
// ICONOS SVG
// ============================================
const icons = {
    car: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
  users:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  building:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
  calendar:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  shield:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  alert:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  camera:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  video:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  trash:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    eye: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    save: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    x: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  arrowLeft:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  search:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  upload:
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  check:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  fileText:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  package:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  receipt:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/></svg>',
  trendingUp:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  trendingDown:
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
  download:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  file: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>',
};

// ============================================
// FUNCIONES UTILITARIAS
// ============================================
function formatCurrency(amount) {
  return (
    "$" +
    amount.toLocaleString("es-EC", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

// ============================================
// FUNCIONES DE AUTENTICACIÓN Y LOGIN
// ============================================
function authenticateUser(email, password) {
  console.log("Autenticando usuario...");
  console.log("Email a buscar:", email);
  console.log(
    "Usuarios disponibles:",
    appState.data.usuarios.map((u) => ({ email: u.email, activo: u.activo })),
  );

  // Solo buscar por email, sin verificar contraseña
  const usuario = appState.data.usuarios.find(
    (u) => u.email === email && u.activo,
  );

  console.log("Usuario encontrado:", usuario);

  if (usuario) {
    appState.usuarioLogueado = usuario;
    appState.isLoggedIn = true;

    // Si es asesor, asignar su sucursal automáticamente
    if (usuario.rol === "asesor" && usuario.sucursales.length > 0) {
      appState.selectedSucursal = usuario.sucursales[0];
    }

    console.log("✓ Autenticación exitosa!");
    return true;
  }

  console.log("✗ Usuario no encontrado");
  return false;
}

function logout() {
  appState.usuarioLogueado = null;
  appState.isLoggedIn = false;
  appState.selectedSucursal = "Todas";
  appState.currentView = "dashboard";

  // Mostrar todos los botones nuevamente al logout
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.style.display = "flex";
  });

  // Re-habilitar selector de sucursal
  const sucursalFilter = document.getElementById("sucursalFilter");
  if (sucursalFilter) {
    sucursalFilter.disabled = false;
  }

  render();
}

function canAccessSucursal(sucursal) {
  if (!appState.usuarioLogueado) return false;
  if (appState.usuarioLogueado.rol === "administrador") return true;
  return appState.usuarioLogueado.sucursales.includes(sucursal);
}

function renderLogin() {
  return `
        <div class="login-container">
            <div class="login-box">
                <div class="login-header">
                    <div style="margin-bottom: 24px;">
                        <div class="logo-icon" style="width: 64px; height: 64px; margin: 0 auto 16px;">
                            ${icons.car}
                        </div>
                        <h1 style="text-align: center; margin-bottom: 8px;">COLLISION PRO</h1>
                        <p style="text-align: center; color: var(--text-secondary); font-size: 0.875rem;">Sistema de Gestión de Reparaciones</p>
                    </div>
                </div>
                
                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="loginEmail" placeholder="tu@email.com" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Contraseña</label>
                        <input type="password" class="form-input" id="loginPassword" placeholder="••••••••" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 16px;">
                        Ingresar al Sistema
                    </button>
                </form>
                
                <div class="login-help">
                    <p style="text-align: center; color: var(--text-secondary); font-size: 0.875rem; margin-top: 16px;">Credenciales de prueba:</p>
                    <div style="background: var(--bg-secondary); padding: 12px; border-radius: 6px; margin-top: 12px; font-size: 0.75rem;">
                        <p><span style="font-weight: 600;">Administrador:</span></p>
                        <p>admin@collisionpro.com / password</p>
                        <p style="margin-top: 8px;"><span style="font-weight: 600;">Asesor:</span></p>
                        <p>asesor1@collisionpro.com / password</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function handleLogin(event) {
  event.preventDefault();
  console.log("Función handleLogin ejecutada");

  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");

  console.log("Email input:", emailInput);
  console.log("Password input:", passwordInput);

  if (!emailInput || !passwordInput) {
    console.error("Login form inputs not found");
    alert("Error: No se encontraron los campos del formulario");
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  console.log("Email ingresado:", email);
  console.log("Usuarios disponibles:", appState.data.usuarios);

  if (authenticateUser(email, password)) {
    console.log("Autenticación exitosa!");
    console.log("Usuario logueado:", appState.usuarioLogueado);
    updateMenuAccess(); // Actualizar acceso al menú
    render();
  } else {
    console.log("Autenticación falló - Usuario no encontrado");
    alert("Usuario no encontrado. Verifica el email.");
    emailInput.value = "";
    if (passwordInput) passwordInput.value = "";
  }
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("es-EC");
}

function generateId(array) {
  return Math.max(...array.map((item) => item.id), 0) + 1;
}

function getStatusBadgeClass(estado) {
    const statusMap = {
    "En reparación": "badge-warning",
    Finalizado: "badge-success",
    "Esperando aprobación": "badge-info",
    Ingresado: "badge-default",
    Pendiente: "badge-default",
    "Enviada al seguro": "badge-warning",
    "Procesada por seguro": "badge-success",
    "Aprobada - Orden de trabajo": "badge-success",
  };
  return statusMap[estado] || "badge-default";
}

function getTipoBadgeClass(tipo) {
    const tipoMap = {
    material: "badge-purple",
    mano_obra: "badge-cyan",
    repuesto: "badge-orange",
    tft: "badge-pink",
    insumos: "badge-violet",
  };
  return tipoMap[tipo] || "badge-default";
}

function getTipoLabel(tipo) {
    const labels = {
    material: "Material",
    mano_obra: "Mano de Obra",
    repuesto: "Repuesto",
    tft: "TFT (Trabajos Fuera del Taller)",
    insumos: "Insumos",
    };
    return labels[tipo] || tipo;
}

// ============================================
// FUNCIONES PARA CONSOLIDACIÓN (PUNTO 9)
// ============================================
function consolidateItems(items) {
  const consolidated = {};

  items.forEach((item) => {
    // Determinar categoría de consolidación
    let categoria = item.descripcion;

    if (
      item.descripcion.toLowerCase().includes("mano") &&
      (item.descripcion.toLowerCase().includes("enderezada") ||
        item.descripcion.toLowerCase().includes("pintura"))
    ) {
      categoria = "Mano de Obra (Enderezada + Pintura)";
    } else if (item.descripcion.toLowerCase().includes("repuesto")) {
      categoria = "Repuestos";
    } else if (
      item.descripcion.toLowerCase().includes("insumo") ||
      item.descripcion.toLowerCase().includes("tft")
    ) {
      categoria = "Insumos/TFT";
    }

    if (!consolidated[categoria]) {
      consolidated[categoria] = {
        descripcion: categoria,
        cantidad: 0,
        subtotal: 0,
        items: [],
      };
    }

    consolidated[categoria].cantidad += item.cantidad;
    consolidated[categoria].subtotal += item.subtotal;
    consolidated[categoria].items.push(item);
  });

  return Object.values(consolidated);
}

// ============================================
// FUNCIONES PARA INFORMES (PUNTO 8)
// ============================================
function generateInformeSucursal(sucursal, mes, anio) {
  const vehiculosSucursal = appState.data.vehicles.filter(
    (v) => v.sucursal === sucursal,
  );

  const informe = {
    sucursal: sucursal,
    mes: mes,
    anio: anio,
    fecha_generacion: new Date().toISOString().split("T")[0],
    vehiculos: vehiculosSucursal.map((vehicle) => {
      const balance = getBalanceByVehicle(vehicle.id);
      const proformaNegociada = appState.data.proformas.find(
        (p) => p.vehiculoId === vehicle.id && p.version === "ajustada",
      );
      const proformaOriginal = appState.data.proformas.find(
        (p) => p.vehiculoId === vehicle.id && p.version === "original",
      );

      // Calcular montos por tipo de gasto
      const gastos = appState.data.gastos.filter(
        (g) => g.vehiculoId === vehicle.id,
      );
      const manoObra = gastos
        .filter((g) => g.tipo === "mano_obra")
        .reduce((sum, g) => sum + g.monto, 0);
      const repuestos = gastos
        .filter((g) => g.tipo === "repuesto")
        .reduce((sum, g) => sum + g.monto, 0);
      const tft = gastos
        .filter((g) => g.tipo === "tft")
        .reduce((sum, g) => sum + g.monto, 0);

      return {
        placa: vehicle.placa,
        color: vehicle.color,
        seguro: vehicle.tieneSeguro ? vehicle.seguro.nombre : "Particular",
        broker: vehicle.tieneSeguro ? vehicle.seguro.broker || "N/A" : "N/A",
        cliente: vehicle.cliente.nombre,
        estado: vehicle.estado,
        ingresos_proforma: proformaNegociada?.total || 0,
        mano_obra_vendida: manoObra,
        repuestos_vendidos: repuestos,
        tft_vendido: tft,
        total_gastos: balance.gastos,
        utilidad: balance.balance,
      };
    }),
    
    totales: {
      vehiculos_reparados: vehiculosSucursal.filter(
        (v) => v.estado === "Finalizado",
      ).length,
      vehiculos_en_proceso: vehiculosSucursal.filter(
        (v) => v.estado === "En reparación",
      ).length,
      vehiculos_negados: 0,
      ingresos_total: vehiculosSucursal.reduce(
        (sum, v) => sum + getBalanceByVehicle(v.id).ingresos,
        0,
      ),
      gastos_total: vehiculosSucursal.reduce(
        (sum, v) => sum + getBalanceByVehicle(v.id).gastos,
        0,
      ),
      utilidad_total: vehiculosSucursal.reduce(
        (sum, v) => sum + getBalanceByVehicle(v.id).balance,
        0,
      ),
    },
  };

  return informe
}

function getAnalisisComercial(sucursal = "Todas") {
  const vehicles =
    sucursal === "Todas"
      ? appState.data.vehicles
      : appState.data.vehicles.filter((v) => v.sucursal === sucursal);

  const analisis = {
    periodo: new Date().toISOString().split("T")[0],
    sucursal: sucursal,
    total_proformas: appState.data.proformas.filter(
      (p) => p.version === "original",
    ).length,
    proformas_aprobadas: appState.data.proformas.filter(
      (p) => p.version === "ajustada",
    ).length,
    proformas_negadas: 0,
    proformas_pendientes: appState.data.proformas.filter(
      (p) => p.version === "original" && p.estado === "Pendiente",
    ).length,

    total_vehiculos: vehicles.length,
    reparados_facturados: vehicles.filter((v) => v.estado === "Finalizado")
      .length,
    en_reparacion: vehicles.filter((v) => v.estado === "En reparación").length,
    esperando_aprobacion: vehicles.filter(
      (v) => v.estado === "Esperando aprobación",
    ).length,

    ingresos_esperados: appState.data.proformas
      .filter((p) => p.version === "ajustada")
      .reduce((sum, p) => sum + p.total, 0),
    gastos_incurridos: appState.data.gastos.reduce(
      (sum, g) => sum + g.monto,
      0,
    ),
    utilidad_neta: 0,

    por_etapa: etapasProceso.map((etapa) => ({
      etapa: etapa.nombre,
      cantidad: vehicles.filter(
        (v) => getEtapaFromEstado(v.estado) === etapa.id,
      ).length,
    })),
  };

  analisis.utilidad_neta =
    analisis.ingresos_esperados - analisis.gastos_incurridos;
  return analisis;
}

function getBalanceDetallado(vehiculoId) {
  const vehicle = appState.data.vehicles.find((v) => v.id === vehiculoId);
  const proformaNegociada = appState.data.proformas.find(
    (p) => p.vehiculoId === vehiculoId && p.version === "ajustada",
  );
  const gastos = appState.data.gastos.filter(
    (g) => g.vehiculoId === vehiculoId,
  );

  const detalleGastos = [
    {
      categoria: "Mano de Obra",
      items: gastos.filter((g) => g.tipo === "mano_obra"),
      total: gastos
        .filter((g) => g.tipo === "mano_obra")
        .reduce((sum, g) => sum + g.monto, 0),
    },
    {
      categoria: "Repuestos",
      items: gastos.filter((g) => g.tipo === "repuesto"),
      total: gastos
        .filter((g) => g.tipo === "repuesto")
        .reduce((sum, g) => sum + g.monto, 0),
    },
    {
      categoria: "TFT (Trabajos Fuera del Taller)",
      items: gastos.filter((g) => g.tipo === "tft"),
      total: gastos
        .filter((g) => g.tipo === "tft")
        .reduce((sum, g) => sum + g.monto, 0),
    },
    {
      categoria: "Materiales e Insumos",
      items: gastos.filter((g) => g.tipo === "material"),
      total: gastos
        .filter((g) => g.tipo === "material")
        .reduce((sum, g) => sum + g.monto, 0),
    },
  ];

  const totalGastos = gastos.reduce((sum, g) => sum + g.monto, 0);
  const ingresosCobrados = proformaNegociada?.total || 0;
  const balance = ingresosCobrados - totalGastos;

  return {
    vehiculo: vehicle,
    proforma: proformaNegociada,
    detalleGastos: detalleGastos.filter((d) => d.items.length > 0),
    totalGastos: totalGastos,
    ingresosCobrados: ingresosCobrados,
    balance: balance,
    margen:
      ingresosCobrados > 0
        ? ((balance / ingresosCobrados) * 100).toFixed(2)
        : 0,
    estado_rentabilidad: balance >= 0 ? "Rentable" : "Pérdida",
  };
}

// ============================================
// FUNCIONES DE EXPORTACIÓN (PUNTO 1)
// ============================================
function downloadProformaExcel(proformaId) {
  const proforma = appState.data.proformas.find((p) => p.id === proformaId);
  if (!proforma) return;

  const vehicle = appState.data.vehicles.find(
    (v) => v.id === proforma.vehiculoId,
  );

  // Crear datos para Excel
  const data = [
    ["PROFORMA", proforma.numero],
    ["Fecha", proforma.fecha],
    ["Placa", proforma.placa],
    ["Cliente", vehicle?.cliente?.nombre || ""],
    ["Seguro", vehicle?.seguro?.nombre || "Sin seguro"],
    [""],
    ["ÍTEM", "DESCRIPCIÓN", "CANTIDAD", "PRECIO UNITARIO", "SUBTOTAL"],
  ];

  proforma.items.forEach((item, index) => {
    data.push([
      index + 1,
      item.descripcion,
      item.cantidad,
      item.precioUnitario,
      item.subtotal,
    ]);
  });

  data.push([""]);
  data.push(["TOTAL", "", "", "", proforma.total]);
  data.push([""]);
  data.push(["Observaciones", proforma.observaciones || ""]);

  // Crear workbook
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);

  // Ajustar anchos de columna
  ws["!cols"] = [
    { wch: 10 },
    { wch: 40 },
    { wch: 12 },
    { wch: 15 },
    { wch: 15 },
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Proforma");
  XLSX.writeFile(wb, `Proforma_${proforma.numero}.xlsx`);
  
  // NUEVO: Abrir Gmail en nueva pestaña
  setTimeout(() => {
    const emailSeguro = vehicle?.seguro?.telefonoSeguro || '';
    const contactoSeguro = vehicle?.seguro?.contacto || '';
    
    const subject = `Proforma ${proforma.numero} - Vehículo ${proforma.placa} (Excel)`;
    const body = 
      `Estimado/a ${contactoSeguro},\n\n` +
      `Adjunto encontrará la proforma ${proforma.numero} en formato Excel para el vehículo ${proforma.placa}.\n\n` +
      `Detalles:\n` +
      `- Cliente: ${vehicle?.cliente?.nombre || ''}\n` +
      `- Vehículo: ${vehicle?.marca || ''} ${vehicle?.modelo || ''}\n` +
      `- Total: ${formatCurrency(proforma.total)}\n\n` +
      `Por favor, adjunte manualmente el archivo Excel descargado.\n\n` +
      `Saludos cordiales,\n` +
      `${appState.usuarioLogueado?.nombre || 'Collision Pro'}`;
    
    // Construir URL de Gmail
    const gmailUrl = 
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(emailSeguro)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    
    // Abrir Gmail en nueva pestaña
    window.open(gmailUrl, '_blank');
  }, 500);
  
  // FLUJO AUTOMÁTICO: Al descargar proforma, cambiar estado a "Enviado a Seguro"
  if (proforma.estado === PROFORMA_ESTADOS.PENDIENTE) {
    changeEstadoProforma(proformaId, PROFORMA_ESTADOS.ENVIADO_SEGURO);
  }
}


function downloadProformaPDF(proformaId) {
  const proforma = appState.data.proformas.find((p) => p.id === proformaId);
  if (!proforma) return;

  const vehicle = appState.data.vehicles.find(
    (v) => v.id === proforma.vehiculoId,
  );
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Encabezado
  doc.setFontSize(18);
  doc.text("PROFORMA", 105, 20, { align: "center" });

  doc.setFontSize(12);
  doc.text(`Número: ${proforma.numero}`, 20, 35);
  doc.text(`Fecha: ${proforma.fecha}`, 20, 42);
  doc.text(`Placa: ${proforma.placa}`, 20, 49);
  doc.text(`Cliente: ${vehicle?.cliente?.nombre || ""}`, 20, 56);
  doc.text(`Seguro: ${vehicle?.seguro?.nombre || "Sin seguro"}`, 20, 63);

  // Tabla de items
  let y = 75;
  doc.setFontSize(10);
  doc.text("Ítem", 20, y);
  doc.text("Descripción", 40, y);
  doc.text("Cant.", 120, y);
  doc.text("P. Unit.", 140, y);
  doc.text("Subtotal", 170, y);

  y += 7;
  doc.line(20, y, 190, y);
  y += 5;

  proforma.items.forEach((item, index) => {
    doc.text((index + 1).toString(), 20, y);
    doc.text(item.descripcion.substring(0, 40), 40, y);
    doc.text(item.cantidad.toString(), 120, y);
    doc.text(formatCurrency(item.precioUnitario), 140, y);
    doc.text(formatCurrency(item.subtotal), 170, y);
    y += 7;
  });

  y += 5;
  doc.line(20, y, 190, y);
  y += 7;

  doc.setFontSize(12);
  doc.text("TOTAL:", 140, y);
  doc.text(formatCurrency(proforma.total), 170, y);

  if (proforma.observaciones) {
    y += 10;
    doc.setFontSize(10);
    doc.text("Observaciones:", 20, y);
    y += 5;
    doc.text(proforma.observaciones, 20, y);
  }

  // Guardar el PDF primero
  doc.save(`Proforma_${proforma.numero}.pdf`);

  // NUEVO: Abrir Gmail directamente con datos pre-llenados
  setTimeout(() => {
    // Email predeterminado del seguro (puedes cambiarlo)
    const emailSeguro = vehicle?.seguro?.contacto || 'seguros@example.com';
    const contactoSeguro = vehicle?.seguro?.contacto || 'Estimado/a';
    
    const subject = `Proforma ${proforma.numero} - Vehículo ${proforma.placa}`;
    const body = 
      `Estimado/a ${contactoSeguro},\n\n` +
      `Adjunto encontrará la proforma ${proforma.numero} para el vehículo ${proforma.placa}.\n\n` +
      `Detalles:\n` +
      `- Cliente: ${vehicle?.cliente?.nombre || ''}\n` +
      `- Vehículo: ${vehicle?.marca || ''} ${vehicle?.modelo || ''} ${vehicle?.anio || ''}\n` +
      `- Color: ${vehicle?.color || ''}\n` +
      `- Total: ${formatCurrency(proforma.total)}\n\n` +
      `Por favor, adjunte manualmente el archivo PDF que se descargó automáticamente.\n\n` +
      `Quedamos atentos a su respuesta.\n\n` +
      `Saludos cordiales,\n` +
      `${appState.usuarioLogueado?.nombre || 'Collision Pro'}\n` +
      `${appState.usuarioLogueado?.email || 'info@collisionpro.com'}`;

    // Construir URL de Gmail
    const gmailUrl = 
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(emailSeguro)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    // Abrir Gmail en nueva pestaña
    window.open(gmailUrl, '_blank');
    
    // Mostrar mensaje de confirmación
    alert(
      '✅ PDF descargado exitosamente!\n\n' +
      '📧 Se abrió Gmail en una nueva pestaña.\n\n' +
      '📎 Por favor, adjunte manualmente el archivo PDF descargado antes de enviar el correo.'
    );
  }, 500);

  // FLUJO AUTOMÁTICO: Al descargar proforma, cambiar estado a "Enviado a Seguro"
  if (proforma.estado === PROFORMA_ESTADOS.PENDIENTE) {
    changeEstadoProforma(proformaId, PROFORMA_ESTADOS.ENVIADO_SEGURO);
  }
}

function downloadOrdenCompraExcel(gastoId) {
  const gasto = appState.data.gastos.find((g) => g.id === gastoId);
  if (!gasto) return;

  const vehicle = appState.data.vehicles.find((v) => v.id === gasto.vehiculoId);

  const data = [
    ["ORDEN DE COMPRA", gasto.ordenCompra],
    ["Fecha", gasto.fecha],
    ["Placa", gasto.placa],
    ["Vehículo", `${vehicle?.marca || ""} ${vehicle?.modelo || ""}`],
    [""],
    ["CONCEPTO", gasto.concepto],
    ["TIPO", getTipoLabel(gasto.tipo)],
    ["PROVEEDOR/TRABAJADOR", gasto.proveedor || gasto.trabajador || ""],
    ["MONTO", formatCurrency(gasto.monto)],
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws["!cols"] = [{ wch: 20 }, { wch: 40 }];
  XLSX.utils.book_append_sheet(wb, ws, "Orden Compra");
  XLSX.writeFile(wb, `OrdenCompra_${gasto.ordenCompra}.xlsx`);
}

function downloadOrdenCompraPDF(gastoId) {
  const gasto = appState.data.gastos.find((g) => g.id === gastoId);
  if (!gasto) return;

  const vehicle = appState.data.vehicles.find((v) => v.id === gasto.vehiculoId);
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("ORDEN DE COMPRA", 105, 20, { align: "center" });

  doc.setFontSize(12);
  let y = 35;
  doc.text(`Número: ${gasto.ordenCompra}`, 20, y);
  y += 7;
  doc.text(`Fecha: ${gasto.fecha}`, 20, y);
  y += 7;
  doc.text(`Placa: ${gasto.placa}`, 20, y);
  y += 7;
  doc.text(`Vehículo: ${vehicle?.marca || ""} ${vehicle?.modelo || ""}`, 20, y);
  y += 15;

  doc.text(`Concepto: ${gasto.concepto}`, 20, y);
  y += 7;
  doc.text(`Tipo: ${getTipoLabel(gasto.tipo)}`, 20, y);
  y += 7;
  doc.text(
    `Proveedor/Trabajador: ${gasto.proveedor || gasto.trabajador || ""}`,
    20,
    y,
  );
  y += 7;
  doc.setFontSize(14);
  doc.text(`Monto: ${formatCurrency(gasto.monto)}`, 20, y);

  doc.save(`OrdenCompra_${gasto.ordenCompra}.pdf`);
}

// ============================================
// ETAPAS DEL PROCESO (PUNTO 2 - KANBAN)
// ============================================
const etapasProceso = [
  { id: "recepcion", nombre: "Recepción", icon: icons.car, color: "#3b82f6" },
  {
    id: "en_proforma",
    nombre: "En Proforma",
    icon: icons.fileText,
    color: "#f59e0b",
  },
  {
    id: "esperando_seguro",
    nombre: "Esperando Seguro",
    icon: icons.clock,
    color: "#f97316",
  },
  {
    id: "orden_generada",
    nombre: "Orden Generada",
    icon: icons.package,
    color: "#10b981",
  },
  {
    id: "en_reparacion",
    nombre: "En Reparación",
    icon: icons.edit,
    color: "#ef4444",
  },
  {
    id: "control_calidad",
    nombre: "Control de Calidad",
    icon: icons.checkCircle,
    color: "#8b5cf6",
  },
  {
    id: "listo_entrega",
    nombre: "Listo para Entrega",
    icon: icons.check,
    color: "#22c55e",
  },
  {
    id: "facturado",
    nombre: "Facturado",
    icon: icons.dollar,
    color: "#06b6d4",
  },
  {
    id: "entregado",
    nombre: "Entregado",
    icon: icons.checkCircle,
    color: "#10b981",
  },
];

function getEtapaFromEstado(estado) {
  const estadoMap = {
    [VEHICULO_ESTADOS.RECEPCION]: "recepcion",
    [VEHICULO_ESTADOS.EN_PROFORMA]: "en_proforma",
    [VEHICULO_ESTADOS.ESPERANDO_SEGURO]: "esperando_seguro",
    [VEHICULO_ESTADOS.ORDEN_GENERADA]: "orden_generada",
    [VEHICULO_ESTADOS.EN_REPARACION]: "en_reparacion",
    [VEHICULO_ESTADOS.CONTROL_CALIDAD]: "control_calidad",
    [VEHICULO_ESTADOS.LISTO_ENTREGA]: "listo_entrega",
    [VEHICULO_ESTADOS.FACTURADO]: "facturado",
    [VEHICULO_ESTADOS.ENTREGADO]: "entregado",
    [VEHICULO_ESTADOS.NEGADO]: "negado",
    Finalizado: "salida",
  };
  return estadoMap[estado] || "recepcion";
}

function getVehiculosByEtapa(etapaId) {
  return appState.data.vehicles.filter((v) => {
    const etapa = getEtapaFromEstado(v.estado);
    return etapa === etapaId;
  });
}

// ============================================
// CÁLCULOS
// ============================================
function getStats() {
  const vehicles =
    appState.selectedSucursal === "Todas"
        ? appState.data.vehicles 
      : appState.data.vehicles.filter(
          (v) => v.sucursal === appState.selectedSucursal,
        );
    
    const totalVehiculos = vehicles.length;
  const enReparacion = vehicles.filter(
    (v) => v.estado === "En reparación",
  ).length;
  const esperandoAprobacion = vehicles.filter(
    (v) => v.estado === "Esperando aprobación",
  ).length;
  const finalizados = vehicles.filter((v) => v.estado === "Finalizado").length;

    let ingresoTotal = 0;
    let gastoTotal = 0;

  vehicles.forEach((v) => {
    const proformasAprobadas = appState.data.proformas.filter(
      (p) => p.vehiculoId === v.id && p.version === "ajustada",
    );
    proformasAprobadas.forEach((p) => (ingresoTotal += p.total));

    const gastosVehiculo = appState.data.gastos.filter(
      (g) => g.vehiculoId === v.id,
    );
    gastosVehiculo.forEach((g) => (gastoTotal += g.monto));
  });

  return {
    totalVehiculos,
    enReparacion,
    esperandoAprobacion,
    finalizados,
    ingresoTotal,
    gastoTotal,
  };
}

function getBalanceByVehicle(vehiculoId) {
  const proformasAprobadas = appState.data.proformas.filter(
    (p) =>
        p.vehiculoId === vehiculoId && 
      (p.version === "ajustada" ||
        (p.version === "original" &&
          p.estado === "Aprobada - Orden de trabajo")),
    );
    const ingresos = proformasAprobadas.reduce((sum, p) => sum + p.total, 0);
    
  const gastosVehiculo = appState.data.gastos.filter(
    (g) => g.vehiculoId === vehiculoId,
  );
    const gastos = gastosVehiculo.reduce((sum, g) => sum + g.monto, 0);
    
    return { ingresos, gastos, balance: ingresos - gastos };
}

function getSucursalStats(sucursal) {
  const vehicles = appState.data.vehicles.filter(
    (v) => v.sucursal === sucursal,
  );
  const enReparacion = vehicles.filter(
    (v) => v.estado === "En reparación",
  ).length;
    return { total: vehicles.length, enReparacion };
}

// ============================================
// RENDERIZADO DE VISTAS
// ============================================
function renderDashboard() {
    const stats = getStats();
  const sucursales = ["Quito Norte", "Quito Sur", "Guayaquil"];
    const recentVehicles = [...appState.data.vehicles].reverse().slice(0, 5);

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Dashboard</h2>
                <span class="text-muted">${appState.selectedSucursal === "Todas" ? "Todas las sucursales" : appState.selectedSucursal}</span>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Total Vehículos</p>
                            <p>${stats.totalVehiculos}</p>
                        </div>
                        <div class="stat-icon blue">${icons.car}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>En Reparación</p>
                            <p class="text-warning">${stats.enReparacion}</p>
                        </div>
                        <div class="stat-icon amber">${icons.edit}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Ingresos Aprobados</p>
                            <p class="text-success">${formatCurrency(stats.ingresoTotal)}</p>
                        </div>
                        <div class="stat-icon green">${icons.trendingUp}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Gastos Totales</p>
                            <p class="text-danger">${formatCurrency(stats.gastoTotal)}</p>
                        </div>
                        <div class="stat-icon red">${icons.trendingDown}</div>
                    </div>
                </div>
            </div>

            <div class="sucursales-grid">
                ${sucursales
                  .map((sucursal) => {
                    const sucStats = getSucursalStats(sucursal);
                    return `
                        <div class="sucursal-card" onclick="filterBySucursal('${sucursal}')">
                            <div class="sucursal-header">
                                ${icons.building}
                                <h3>${sucursal}</h3>
                            </div>
                            <div class="sucursal-stats">
                                <div class="sucursal-stat">
                                    <span>Vehículos:</span>
                                    <span>${sucStats.total}</span>
                                </div>
                                <div class="sucursal-stat">
                                    <span>En reparación:</span>
                                    <span class="text-warning">${sucStats.enReparacion}</span>
                                </div>
                            </div>
                        </div>
                    `;
                  })
                  .join("")}
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Últimos Vehículos Ingresados</h3>
                </div>
                <div class="card-body">
                    ${recentVehicles
                      .map(
                        (vehicle) => `
                        <div class="list-item" onclick="viewVehicleDetail(${vehicle.id})">
                            <div class="list-item-info">
                                <div class="list-item-icon">${vehicle.placa.slice(0, 3)}</div>
                                <div class="list-item-text">
                                    <h4>${vehicle.placa}</h4>
                                    <p>${vehicle.marca} ${vehicle.modelo} - ${vehicle.cliente.nombre}</p>
                                </div>
                            </div>
                            <div class="list-item-meta">
                                <span class="badge ${getStatusBadgeClass(vehicle.estado)}">${vehicle.estado}</span>
                                <span class="text-muted">${vehicle.sucursal}</span>
                            </div>
                        </div>
                    `,
                      )
                      .join("")}
                </div>
            </div>
        </div>
    `;
}

function hasActiveAdvancedFilters() {
  // Si filteredVehicles no es null, significa que se aplicaron filtros
  // null = sin filtros, [] = filtros aplicados pero sin resultados
  return appState.filteredVehicles !== null;
}

/**function renderVehicles() {
  // Verificar si hay filtros avanzados activos
  const hasFilters = hasActiveAdvancedFilters();
  
  // Si hay filtros avanzados, usar filteredVehicles (puede estar vacío)
  // Si no hay filtros, usar datos normales filtrados por sucursal
  let vehicles;
  if (hasFilters) {
    vehicles = appState.filteredVehicles || [];
  } else {
    // Sin filtros avanzados, usar filtrado por sucursal y búsqueda simple
    vehicles = appState.selectedSucursal === "Todas"
        ? appState.data.vehicles 
      : appState.data.vehicles.filter(
          (v) => v.sucursal === appState.selectedSucursal,
        );

    // Aplicar búsqueda simple si existe
    if (appState.searchTerm) {
        const term = appState.searchTerm.toLowerCase();
      vehicles = vehicles.filter(
        (v) =>
            v.placa.toLowerCase().includes(term) || 
          v.cliente.nombre.toLowerCase().includes(term),
        );
    }
    }

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Vehículos</h2>
                <button class="btn btn-primary" onclick="openModal('newVehicle')">
                    ${icons.plus} Nuevo Vehículo
                </button>
            </div>

            ${renderAdvancedSearch()}

            <div class="search-bar">
                ${icons.search}
                <input type="text" placeholder="Buscar por placa o cliente..." value="${appState.searchTerm}" oninput="handleSearch(this.value)">
            </div>

            ${vehicles.length === 0 ? `
                <div class="empty-state" style="padding: 60px 20px; text-align: center; color: var(--text-muted);">
                    <p style="font-size: 1.125rem; margin-bottom: 8px;">No se encontraron vehículos</p>
                    ${hasFilters ? '<p style="font-size: 0.875rem; margin-top: 8px;">Intenta limpiar los filtros o ajustar los criterios de búsqueda</p>' : '<p style="font-size: 0.875rem; margin-top: 8px;">No hay vehículos registrados en esta sucursal</p>'}
                </div>
            ` : `
            <div class="vehicles-grid">
                ${vehicles
                  .map((vehicle) => {
                    const balance = getBalanceByVehicle(vehicle.id);
                    return `
                        <div class="vehicle-card">
                            <div class="vehicle-header">
                                <div class="vehicle-info">
                                    <div class="vehicle-plate-icon">${vehicle.placa.slice(0, 3)}</div>
                                    <div class="vehicle-details">
                                        <h3>${vehicle.placa}</h3>
                                        <p>${vehicle.marca} ${vehicle.modelo} ${vehicle.anio}</p>
                                    </div>
                                </div>
                                <select class="form-select status-select" style="padding: 4px 8px; font-size: 0.75rem; background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: var(--radius-sm);" onchange="changeEstadoVehiculo(${vehicle.id}, this.value)">
                                    <option value="${VEHICULO_ESTADOS.RECEPCION}" ${vehicle.estado === VEHICULO_ESTADOS.RECEPCION ? "selected" : ""}>${VEHICULO_ESTADOS.RECEPCION}</option>
                                    <option value="${VEHICULO_ESTADOS.EN_PROFORMA}" ${vehicle.estado === VEHICULO_ESTADOS.EN_PROFORMA ? "selected" : ""}>${VEHICULO_ESTADOS.EN_PROFORMA}</option>
                                    <option value="${VEHICULO_ESTADOS.ESPERANDO_SEGURO}" ${vehicle.estado === VEHICULO_ESTADOS.ESPERANDO_SEGURO ? "selected" : ""}>${VEHICULO_ESTADOS.ESPERANDO_SEGURO}</option>
                                    <option value="${VEHICULO_ESTADOS.ORDEN_GENERADA}" ${vehicle.estado === VEHICULO_ESTADOS.ORDEN_GENERADA ? "selected" : ""}>${VEHICULO_ESTADOS.ORDEN_GENERADA}</option>
                                    <option value="${VEHICULO_ESTADOS.EN_REPARACION}" ${vehicle.estado === VEHICULO_ESTADOS.EN_REPARACION ? "selected" : ""}>${VEHICULO_ESTADOS.EN_REPARACION}</option>
                                    <option value="${VEHICULO_ESTADOS.CONTROL_CALIDAD}" ${vehicle.estado === VEHICULO_ESTADOS.CONTROL_CALIDAD ? "selected" : ""}>${VEHICULO_ESTADOS.CONTROL_CALIDAD}</option>
                                    <option value="${VEHICULO_ESTADOS.LISTO_ENTREGA}" ${vehicle.estado === VEHICULO_ESTADOS.LISTO_ENTREGA ? "selected" : ""}>${VEHICULO_ESTADOS.LISTO_ENTREGA}</option>
                                    <option value="${VEHICULO_ESTADOS.FACTURADO}" ${vehicle.estado === VEHICULO_ESTADOS.FACTURADO ? "selected" : ""}>${VEHICULO_ESTADOS.FACTURADO}</option>
                                    <option value="${VEHICULO_ESTADOS.ENTREGADO}" ${vehicle.estado === VEHICULO_ESTADOS.ENTREGADO ? "selected" : ""}>${VEHICULO_ESTADOS.ENTREGADO}</option>
                                    <option value="${VEHICULO_ESTADOS.NEGADO}" ${vehicle.estado === VEHICULO_ESTADOS.NEGADO ? "selected" : ""}>${VEHICULO_ESTADOS.NEGADO}</option>
                                </select>
                            </div>

                            <div class="vehicle-meta">
                                <div class="vehicle-meta-item">
                                    ${icons.users}
                                    <span>${vehicle.cliente.nombre}</span>
                                </div>
                                <div class="vehicle-meta-item">
                                    ${icons.building}
                                    <span>${vehicle.sucursal}</span>
                                </div>
                                <div class="vehicle-meta-item">
                                    ${icons.calendar}
                                    <span>${vehicle.fechaIngreso}</span>
                                </div>
                                <div class="vehicle-meta-item">
                                    ${icons.shield}
                                    <span class="${vehicle.tieneSeguro ? "text-success" : ""}">${vehicle.tieneSeguro ? vehicle.seguro.nombre : "Sin seguro"}</span>
                                </div>
                            </div>

                            ${
                              balance.ingresos > 0
                                ? `
                                <div class="vehicle-balance">
                                    <div class="vehicle-balance-row">
                                        <span>Balance:</span>
                                        <span class="font-bold ${balance.balance >= 0 ? "text-success" : "text-danger"}">${formatCurrency(balance.balance)}</span>
                                    </div>
                                </div>
                            `
                                : ""
                            }

                            <div class="vehicle-actions">
                                <button class="btn btn-secondary" onclick="viewVehicleDetail(${vehicle.id})">
                                    ${icons.eye} Ver detalle
                                </button>
                                <button class="btn btn-link" onclick="openProformaModal(${vehicle.id})">
                                    ${icons.fileText} Nueva Proforma
                                </button>
                                <button class="btn btn-primary" onclick="sendEmailToClient(${vehicle.id})" style="margin-top: 8px; width: 100%;">
                                    📧 Enviar correo al cliente
                                </button>
                            </div>
                        </div>
                    `;
                  })
                  .join("")}
            </div>
            `}
        </div>
    `;
}*/

function renderVehicles() {
  const hasFilters = hasActiveAdvancedFilters();

  let vehicles;
  if (hasFilters) {
    vehicles = appState.filteredVehicles || [];
  } else {
    vehicles =
      appState.selectedSucursal === "Todas"
        ? appState.data.vehicles
        : appState.data.vehicles.filter(
            (v) => v.sucursal === appState.selectedSucursal
          );

    if (appState.searchTerm) {
      const term = appState.searchTerm.toLowerCase();
      vehicles = vehicles.filter(
        (v) =>
          v.placa.toLowerCase().includes(term) ||
          v.cliente.nombre.toLowerCase().includes(term)
      );
    }
  }

  return `
    <div class="fade-in">
      <div class="page-header">
        <h2 class="page-title">Vehículos</h2>
        <button class="btn btn-primary" onclick="openModal('newVehicle')">
          ${icons.plus} Nuevo Vehículo
        </button>
      </div>

      ${renderAdvancedSearch()}

      <div class="search-bar">
        ${icons.search}
        <input
          type="text"
          placeholder="Buscar por placa o cliente..."
          value="${appState.searchTerm}"
          oninput="handleSearch(this.value)"
        />
      </div>

      ${
        vehicles.length === 0
          ? `
        <div class="empty-state" style="padding: 60px 20px; text-align: center;">
          <p>No se encontraron vehículos</p>
        </div>
      `
          : `
        <div class="vehicles-grid">
          ${vehicles
            .map((vehicle) => {
              const balance = getBalanceByVehicle(vehicle.id);

              return `
              <div class="vehicle-card">
                <div class="vehicle-header">
                  <div class="vehicle-info">
                    <div class="vehicle-plate-icon">
                      ${vehicle.placa.slice(0, 3)}
                    </div>
                    <div class="vehicle-details">
                      <h3>${vehicle.placa}</h3>
                      <p>${vehicle.marca} ${vehicle.modelo} ${vehicle.anio}</p>
                    </div>
                  </div>

                  <!-- ESTADO SOLO LABEL -->
                  <div class="vehicle-status">
                    <span class="status-label">
                      ${icons.settings} ${vehicle.estado}
                    </span>
                  </div>
                </div>

                <div class="vehicle-meta">
                  <div class="vehicle-meta-item">
                    ${icons.users}
                    <span>${vehicle.cliente.nombre}</span>
                  </div>
                  <div class="vehicle-meta-item">
                    ${icons.building}
                    <span>${vehicle.sucursal}</span>
                  </div>
                  <div class="vehicle-meta-item">
                    ${icons.calendar}
                    <span>${vehicle.fechaIngreso}</span>
                  </div>
                  <div class="vehicle-meta-item">
                    ${icons.shield}
                    <span class="${vehicle.tieneSeguro ? "text-success" : ""}">
                      ${vehicle.tieneSeguro ? vehicle.seguro.nombre : "Sin seguro"}
                    </span>
                  </div>
                </div>

                ${
                  balance.ingresos > 0
                    ? `
                    <div class="vehicle-balance">
                      <div class="vehicle-balance-row">
                        <span>Balance:</span>
                        <span class="font-bold ${
                          balance.balance >= 0
                            ? "text-success"
                            : "text-danger"
                        }">
                          ${formatCurrency(balance.balance)}
                        </span>
                      </div>
                    </div>
                  `
                    : ""
                }

                <div class="vehicle-actions">
                  <button class="btn btn-secondary" onclick="viewVehicleDetail(${vehicle.id})">
                    ${icons.eye} Ver detalle
                  </button>

                  <button class="btn btn-link" onclick="openProformaModal(${vehicle.id})">
                    ${icons.fileText} Nueva Proforma
                  </button>

                  <button
                    class="btn btn-primary"
                    onclick="sendEmailToClient(${vehicle.id})"
                    style="margin-top: 8px; width: 100%;"
                  >
                    📧 Enviar correo al cliente
                  </button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      `}
    </div>
  `;
}


// ============================================
// FUNCIONES PARA ENVIAR CORREO AL CLIENTE
// ============================================
function sendEmailToClient(vehicleId) {
  const vehicle = appState.data.vehicles.find(v => v.id === vehicleId);
  if (!vehicle) return;
  
  // Generar PDF primero
  generateVehicleInfoPDF(vehicle);
  
  // Esperar un momento para que se genere el PDF
  setTimeout(() => {
    const emailCliente = vehicle.cliente.email || '';
    const nombreCliente = vehicle.cliente.nombre || '';
    
    const subject = encodeURIComponent(`Información de su vehículo ${vehicle.placa} - Collision Pro`);
    const body = encodeURIComponent(
      `Estimado/a ${nombreCliente},\n\n` +
      `Adjunto encontrará la información detallada de su vehículo:\n\n` +
      `📋 DATOS DEL VEHÍCULO:\n` +
      `- Placa: ${vehicle.placa}\n` +
      `- Marca: ${vehicle.marca || 'N/A'}\n` +
      `- Modelo: ${vehicle.modelo || 'N/A'}\n` +
      `- Año: ${vehicle.anio || 'N/A'}\n` +
      `- Color: ${vehicle.color || 'N/A'}\n` +
      `- Estado actual: ${vehicle.estado}\n` +
      `- Fecha de ingreso: ${vehicle.fechaIngreso}\n` +
      `- Sucursal: ${vehicle.sucursal}\n\n` +
      `🔧 DAÑOS REPORTADOS:\n` +
      `${vehicle.descripcionDanios || 'No especificado'}\n\n` +
      `${vehicle.tieneSeguro ? 
        `🛡️ SEGURO:\n` +
        `- Aseguradora: ${vehicle.seguro.nombre}\n` +
        `- Póliza: ${vehicle.seguro.poliza}\n` +
        `- Contacto: ${vehicle.seguro.contacto}\n\n` 
        : '💰 CLIENTE PARTICULAR (Sin seguro)\n\n'
      }` +
      `📎 Por favor, adjunte manualmente el archivo PDF que se descargó automáticamente con toda la información detallada.\n\n` +
      `Si tiene alguna pregunta o necesita información adicional, no dude en contactarnos.\n\n` +
      `Saludos cordiales,\n` +
      `${appState.usuarioLogueado?.nombre || 'Collision Pro'}\n` +
      `${appState.usuarioLogueado?.email || 'info@collisionpro.com'}\n` +
      `Sucursal ${vehicle.sucursal}`
    );
    
    // Construir URL de Gmail
    const gmailUrl = 
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(emailCliente)}` +
      `&su=${subject}` +
      `&body=${body}`;
    
    // Abrir Gmail en nueva pestaña
    window.open(gmailUrl, '_blank');
    
    // Mostrar mensaje de confirmación
    alert(
      '✅ PDF generado exitosamente!\n\n' +
      '📧 Se abrió Gmail en una nueva pestaña.\n\n' +
      '📎 Por favor, adjunte manualmente el archivo PDF descargado antes de enviar el correo.'
    );
  }, 500);
}
function generateVehicleInfoPDF(vehicle) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  // Encabezado
  doc.setFontSize(20);
  doc.setTextColor(41, 128, 185);
  doc.text("COLLISION PRO", 105, 20, { align: "center" });
  
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("Información del Vehículo", 105, 30, { align: "center" });
  
  // Línea separadora
  doc.setDrawColor(41, 128, 185);
  doc.setLineWidth(0.5);
  doc.line(20, 35, 190, 35);
  
  let y = 45;
  
  // DATOS DEL VEHÍCULO
  doc.setFontSize(12);
  doc.setTextColor(41, 128, 185);
  doc.text("DATOS DEL VEHÍCULO", 20, y);
  y += 7;
  
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Placa: ${vehicle.placa}`, 20, y);
  doc.text(`Estado: ${vehicle.estado}`, 120, y);
  y += 6;
  doc.text(`Marca: ${vehicle.marca || 'N/A'}`, 20, y);
  doc.text(`Modelo: ${vehicle.modelo || 'N/A'}`, 120, y);
  y += 6;
  doc.text(`Año: ${vehicle.anio || 'N/A'}`, 20, y);
  doc.text(`Color: ${vehicle.color || 'N/A'}`, 120, y);
  y += 6;
  doc.text(`Sucursal: ${vehicle.sucursal}`, 20, y);
  doc.text(`Fecha de ingreso: ${vehicle.fechaIngreso}`, 120, y);
  y += 10;
  
  // DATOS DEL CLIENTE
  doc.setFontSize(12);
  doc.setTextColor(41, 128, 185);
  doc.text("DATOS DEL CLIENTE", 20, y);
  y += 7;
  
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Nombre: ${vehicle.cliente.nombre}`, 20, y);
  y += 6;
  doc.text(`Cédula/RUC: ${vehicle.cliente.cedula || 'N/A'}`, 20, y);
  doc.text(`Teléfono: ${vehicle.cliente.telefono || 'N/A'}`, 120, y);
  y += 6;
  doc.text(`Email: ${vehicle.cliente.email || 'N/A'}`, 20, y);
  y += 10;
  
  // DATOS DEL SEGURO
  if (vehicle.tieneSeguro && vehicle.seguro) {
    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text("DATOS DEL SEGURO", 20, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Aseguradora: ${vehicle.seguro.nombre}`, 20, y);
    y += 6;
    doc.text(`No. Póliza: ${vehicle.seguro.poliza}`, 20, y);
    y += 6;
    doc.text(`Bróker: ${vehicle.seguro.broker || 'N/A'}`, 20, y);
    y += 6;
    doc.text(`Contacto: ${vehicle.seguro.contacto}`, 20, y);
    doc.text(`Teléfono: ${vehicle.seguro.telefonoSeguro}`, 120, y);
    y += 10;
  } else {
    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text("TIPO DE CLIENTE", 20, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text("Cliente Particular (Sin seguro)", 20, y);
    y += 10;
  }
  
  // DESCRIPCIÓN DE DAÑOS
  doc.setFontSize(12);
  doc.setTextColor(41, 128, 185);
  doc.text("DESCRIPCIÓN DE DAÑOS", 20, y);
  y += 7;
  
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  const descripcionLines = doc.splitTextToSize(
    vehicle.descripcionDanios || 'No especificado', 
    170
  );
  doc.text(descripcionLines, 20, y);
  y += descripcionLines.length * 6 + 4;
  
  // PARTES AFECTADAS
  if (vehicle.partesAfectadas && vehicle.partesAfectadas.length > 0) {
    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text("PARTES AFECTADAS", 20, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    const partesFormateadas = vehicle.partesAfectadas.map(p => 
      p.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    );
    partesFormateadas.forEach((parte, index) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(`• ${parte}`, 25, y);
      y += 5;
    });
    y += 5;
  }
  
  // BITÁCORA
  if (vehicle.bitacora && vehicle.bitacora.length > 0) {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text("BITÁCORA DE LLEGADA", 20, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    const bitacoraFormateada = vehicle.bitacora.map(b => 
      b.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    );
    bitacoraFormateada.forEach(item => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(`✓ ${item}`, 25, y);
      y += 5;
    });
    y += 5;
  }
  
  // DETALLE ADICIONAL DE BITÁCORA
  if (vehicle.bitacoraDetalle) {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Detalle adicional:", 20, y);
    y += 5;
    doc.setTextColor(0, 0, 0);
    const detalleLines = doc.splitTextToSize(vehicle.bitacoraDetalle, 170);
    doc.text(detalleLines, 20, y);
    y += detalleLines.length * 5 + 5;
  }
  
  // EVIDENCIA MULTIMEDIA
  if (y > 250) {
    doc.addPage();
    y = 20;
  }
  
  doc.setFontSize(12);
  doc.setTextColor(41, 128, 185);
  doc.text("EVIDENCIA MULTIMEDIA", 20, y);
  y += 7;
  
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Fotos adjuntas: ${vehicle.fotos?.length || 0}`, 20, y);
  y += 6;
  doc.text(`Videos adjuntos: ${vehicle.videos?.length || 0}`, 20, y);
  y += 10;
  
  // BALANCE (si existe)
  const balance = getBalanceByVehicle(vehicle.id);
  if (balance.ingresos > 0 || balance.gastos > 0) {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text("ESTADO FINANCIERO", 20, y);
    y += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Ingresos aprobados: ${formatCurrency(balance.ingresos)}`, 20, y);
    y += 6;
    doc.text(`Gastos incurridos: ${formatCurrency(balance.gastos)}`, 20, y);
    y += 6;
    
    doc.setFontSize(11);
    if (balance.balance >= 0) {
      doc.setTextColor(34, 139, 34);
    } else {
      doc.setTextColor(220, 20, 60);
    }
    doc.text(`Balance: ${formatCurrency(balance.balance)}`, 20, y);
  }
  
  // Pie de página
  doc.setFontSize(8);
  doc.setTextColor(128, 128, 128);
  doc.text(
    `Documento generado el ${new Date().toLocaleDateString('es-EC')} por ${appState.usuarioLogueado?.nombre || 'Sistema'}`,
    105,
    285,
    { align: "center" }
  );
  
  // Guardar el PDF
  doc.save(`Vehiculo_${vehicle.placa}_Info.pdf`);
}
/****************************************** */
function renderVehicleDetail() {
    const vehicle = appState.selectedVehicle;
  if (!vehicle) return "";

    const balance = getBalanceByVehicle(vehicle.id);
  const vehicleProformas = appState.data.proformas.filter(
    (p) => p.vehiculoId === vehicle.id,
  );
  const vehicleGastos = appState.data.gastos.filter(
    (g) => g.vehiculoId === vehicle.id,
  );

    return `
        <div class="fade-in">
            <a class="back-link" onclick="navigateTo('vehicles')">
                ${icons.arrowLeft} Volver a vehículos
            </a>

            <div class="detail-header">
                <div class="detail-header-top">
                    <div class="detail-vehicle-info">
                        <div class="detail-plate-icon">${vehicle.placa.slice(0, 3)}</div>
                        <div class="detail-vehicle-text">
                            <h2>${vehicle.placa}</h2>
                            <p>${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} - ${vehicle.color}</p>
                            <select class="form-select status-select" style="margin-top: 12px; width: auto; display: inline-block;" onchange="changeEstadoVehiculo(${vehicle.id}, this.value)">
                                <option value="${VEHICULO_ESTADOS.RECEPCION}" ${vehicle.estado === VEHICULO_ESTADOS.RECEPCION ? "selected" : ""}>${VEHICULO_ESTADOS.RECEPCION}</option>
                                <option value="${VEHICULO_ESTADOS.EN_PROFORMA}" ${vehicle.estado === VEHICULO_ESTADOS.EN_PROFORMA ? "selected" : ""}>${VEHICULO_ESTADOS.EN_PROFORMA}</option>
                                <option value="${VEHICULO_ESTADOS.ESPERANDO_SEGURO}" ${vehicle.estado === VEHICULO_ESTADOS.ESPERANDO_SEGURO ? "selected" : ""}>${VEHICULO_ESTADOS.ESPERANDO_SEGURO}</option>
                                <option value="${VEHICULO_ESTADOS.ORDEN_GENERADA}" ${vehicle.estado === VEHICULO_ESTADOS.ORDEN_GENERADA ? "selected" : ""}>${VEHICULO_ESTADOS.ORDEN_GENERADA}</option>
                                <option value="${VEHICULO_ESTADOS.EN_REPARACION}" ${vehicle.estado === VEHICULO_ESTADOS.EN_REPARACION ? "selected" : ""}>${VEHICULO_ESTADOS.EN_REPARACION}</option>
                                <option value="${VEHICULO_ESTADOS.CONTROL_CALIDAD}" ${vehicle.estado === VEHICULO_ESTADOS.CONTROL_CALIDAD ? "selected" : ""}>${VEHICULO_ESTADOS.CONTROL_CALIDAD}</option>
                                <option value="${VEHICULO_ESTADOS.LISTO_ENTREGA}" ${vehicle.estado === VEHICULO_ESTADOS.LISTO_ENTREGA ? "selected" : ""}>${VEHICULO_ESTADOS.LISTO_ENTREGA}</option>
                                <option value="${VEHICULO_ESTADOS.FACTURADO}" ${vehicle.estado === VEHICULO_ESTADOS.FACTURADO ? "selected" : ""}>${VEHICULO_ESTADOS.FACTURADO}</option>
                                <option value="${VEHICULO_ESTADOS.ENTREGADO}" ${vehicle.estado === VEHICULO_ESTADOS.ENTREGADO ? "selected" : ""}>${VEHICULO_ESTADOS.ENTREGADO}</option>
                                <option value="${VEHICULO_ESTADOS.NEGADO}" ${vehicle.estado === VEHICULO_ESTADOS.NEGADO ? "selected" : ""}>${VEHICULO_ESTADOS.NEGADO}</option>
                            </select>
                        </div>
                    </div>
                    <div class="detail-actions">
                        <button class="btn btn-primary" onclick="openProformaModal(${vehicle.id})">
                            ${icons.fileText} Nueva Proforma
                        </button>
                        <button class="btn btn-secondary" onclick="openGastoModal(${vehicle.id})">
                            ${icons.package} Registrar Gasto
                        </button>
                    </div>
                </div>

                <div class="info-grid">
                    <div class="info-section">
                        <div class="info-section-title">${icons.users} Datos del Cliente</div>
                        <div class="info-row"><span>Nombre:</span><span>${vehicle.cliente.nombre}</span></div>
                        <div class="info-row"><span>Cédula:</span><span>${vehicle.cliente.cedula}</span></div>
                        <div class="info-row"><span>Teléfono:</span><span>${vehicle.cliente.telefono}</span></div>
                        <div class="info-row"><span>Email:</span><span>${vehicle.cliente.email}</span></div>
                    </div>
                    <div class="info-section">
                        <div class="info-section-title">${icons.shield} Datos del Seguro</div>
                        ${
                          vehicle.tieneSeguro
                            ? `
                            <div class="info-row"><span>Aseguradora:</span><span>${vehicle.seguro.nombre}</span></div>
                            <div class="info-row"><span>Póliza:</span><span>${vehicle.seguro.poliza}</span></div>
                            <div class="info-row"><span>Bróker:</span><span>${vehicle.seguro.broker || "N/A"}</span></div>
                            <div class="info-row"><span>Contacto:</span><span>${vehicle.seguro.contacto}</span></div>
                            <div class="info-row"><span>Teléfono:</span><span>${vehicle.seguro.telefonoSeguro}</span></div>
                        `
                            : '<p class="text-muted">Sin seguro - Cliente particular</p>'
                        }
                    </div>
                </div>

                <div class="info-section mt-6">
                    <div class="info-section-title">${icons.alert} Descripción de Daños</div>
                    <p>${vehicle.descripcionDanios}</p>
                </div>

                ${
                  vehicle.bitacora && vehicle.bitacora.length > 0
                    ? `
                    <div class="info-section mt-6">
                        <div class="info-section-title">${icons.alert} Bitácora de Llegada</div>
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
                            ${vehicle.bitacora
                              .map(
                                (item) => `
                                <div style="padding: 8px; background: var(--bg-secondary); border-radius: 6px;">
                                    <p style="font-size: 0.875rem; text-transform: capitalize;">${item.replace(/_/g, " ")}</p>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                        ${
                          vehicle.bitacoraDetalle
                            ? `
                            <div style="margin-top: 12px; padding: 12px; background: var(--bg-secondary); border-radius: 6px; border-left: 3px solid var(--accent);">
                                <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 4px;">Detalle adicional:</p>
                                <p>${vehicle.bitacoraDetalle}</p>
                            </div>
                        `
                            : ""
                        }
                    </div>
                `
                    : ""
                }

                <div class="info-section mt-6">
                    <div class="info-section-title">${icons.camera} Fotos y Videos</div>
                    <div style="display: flex; gap: 16px;">
                        <div class="vehicle-meta-item">${icons.camera} ${vehicle.fotos?.length || 0} fotos</div>
                        <div class="vehicle-meta-item">${icons.video} ${vehicle.videos?.length || 0} videos</div>
                    </div>
                </div>

                ${
                  vehicle.archivosSeguro && vehicle.archivosSeguro.length > 0
                    ? `
                    <div class="info-section mt-6">
                        <div class="info-section-title">${icons.file} Archivos del Seguro</div>
                        <div style="display: grid; gap: 8px;">
                            ${vehicle.archivosSeguro
                              .map(
                                (archivo) => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; background: var(--bg-secondary); border-radius: 6px;">
                                    <div>
                                        <p style="font-size: 0.875rem; font-weight: 500;">${archivo.nombre}</p>
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Categoría: ${archivo.categoria}</p>
                                    </div>
                                </div>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                `
                    : ""
                }

                <div class="balance-grid">
                    <div class="balance-card income">
                        <p>Ingresos</p>
                        <p>${formatCurrency(balance.ingresos)}</p>
                    </div>
                    <div class="balance-card expense">
                        <p>Gastos</p>
                        <p>${formatCurrency(balance.gastos)}</p>
                    </div>
                    <div class="balance-card profit">
                        <p>Balance</p>
                        <p>${formatCurrency(balance.balance)}</p>
                    </div>
                </div>
            </div>

            <div class="card mb-6">
                <div class="card-header">
                    <h3 class="card-title">Proformas</h3>
                </div>
                <div class="card-body">
                    ${
                      vehicleProformas.length > 0
                        ? vehicleProformas
                            .map(
                              (proforma) => `
                        <div class="list-item">
                            <div class="list-item-text">
                                <h4>${proforma.numero} <span class="badge ${proforma.version === "original" ? "badge-info" : "badge-success"}">${proforma.version === "original" ? "Original" : "Orden de Trabajo"}</span></h4>
                                <p>${proforma.fecha} - ${proforma.estado}</p>
                            </div>
                            <div class="list-item-meta">
                                <span class="font-bold" style="font-size: 1.125rem;">${formatCurrency(proforma.total)}</span>
                                ${
                                  proforma.version === "original" &&
                                  proforma.estado !== PROFORMA_ESTADOS.PROCESADO
                                    ? `
                                    <button class="btn btn-link" onclick="openOrdenTrabajoModal(${proforma.id})">Crear Orden de Trabajo</button>
                                `
                                    : ""
                                }
                            </div>
                        </div>
                    `,
                            )
                            .join("")
                        : '<div class="empty-state">No hay proformas registradas</div>'
                    }
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Gastos y Órdenes de Compra</h3>
                    <button class="btn btn-link" onclick="openGastoModal(${vehicle.id})">
                        ${icons.plus} Agregar gasto
                    </button>
                </div>
                <div class="card-body">
                    ${
                      vehicleGastos.length > 0
                        ? vehicleGastos
                            .map(
                              (gasto) => `
                        <div class="list-item">
                            <div class="list-item-text">
                                <h4>${gasto.concepto} <span class="badge ${getTipoBadgeClass(gasto.tipo)}">${getTipoLabel(gasto.tipo)}</span></h4>
                                <p>${gasto.ordenCompra} - ${gasto.fecha} ${gasto.proveedor ? "- " + gasto.proveedor : ""} ${gasto.trabajador ? "- " + gasto.trabajador : ""}</p>
                            </div>
                            <span class="font-bold text-danger">${formatCurrency(gasto.monto)}</span>
                        </div>
                    `,
                            )
                            .join("")
                        : '<div class="empty-state">No hay gastos registrados</div>'
                    }
                </div>
            </div>
        </div>
    `;
}

function renderProformas() {
  const hasFilters = hasActiveAdvancedFilters();
  let proformas;
  
  if (hasFilters) {
    proformas = appState.filteredProformas || [];
    proformas = proformas.filter((p) => p.version === "original");
  } else {
    proformas = appState.data.proformas.filter((p) => p.version === "original");
  }

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Proformas</h2>
            </div>

            ${renderAdvancedSearch()}

            <div class="card">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Placa</th>
                                <th>Fecha</th>
                                <th>Creado Por</th>
                                <th>Versión</th>
                                <th>Estado</th>
                                <th class="text-right">Total</th>
                                <th class="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${proformas
                              .map(
                                (proforma) => `
                                <tr>
                                    <td class="font-bold">${proforma.numero}</td>
                                    <td><span class="font-mono text-accent">${proforma.placa}</span></td>
                                    <td class="text-muted">${proforma.fecha}</td>
                                    <td class="text-muted">${proforma.creadoPor?.nombre || "N/A"}</td>
                                    <td><span class="badge badge-info">Original</span></td>
                                    <td>
                                        <select class="form-select status-select" style="padding: 4px 8px; font-size: 0.75rem;" onchange="changeEstadoProforma(${proforma.id}, this.value)">
                                            <option value="${PROFORMA_ESTADOS.PENDIENTE}" ${proforma.estado === PROFORMA_ESTADOS.PENDIENTE ? "selected" : ""}>${PROFORMA_ESTADOS.PENDIENTE}</option>
                                            <option value="${PROFORMA_ESTADOS.ENVIADO_SEGURO}" ${proforma.estado === PROFORMA_ESTADOS.ENVIADO_SEGURO ? "selected" : ""}>${PROFORMA_ESTADOS.ENVIADO_SEGURO}</option>
                                            <option value="${PROFORMA_ESTADOS.PROCESADO}" ${proforma.estado === PROFORMA_ESTADOS.PROCESADO ? "selected" : ""}>${PROFORMA_ESTADOS.PROCESADO}</option>
                                            <option value="${PROFORMA_ESTADOS.RECHAZADO}" ${proforma.estado === PROFORMA_ESTADOS.RECHAZADO ? "selected" : ""}>${PROFORMA_ESTADOS.RECHAZADO}</option>
                                        </select>
                                    </td>
                                    <td class="text-right font-bold">${formatCurrency(proforma.total)}</td>
                                    <td class="text-right">
                                        <button class="btn-icon" title="Ver">${icons.eye}</button>
                                        <button class="btn-icon" onclick="downloadProformaExcel(${proforma.id})" title="Descargar Excel">${icons.download}</button>
                                        <button class="btn-icon" onclick="downloadProformaPDF(${proforma.id})" title="Descargar PDF">${icons.file}</button>
                                        ${
                                          proforma.estado !== PROFORMA_ESTADOS.PROCESADO
                                            ? `
                                            <button class="btn-icon" onclick="openOrdenTrabajoModal(${proforma.id})" title="Crear Orden de Trabajo">${icons.edit}</button>
                                        `
                                            : ""
                                        }
                                    </td>
                                </tr>
                            `,
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderOrdenes() {
  const hasFilters = hasActiveAdvancedFilters();
  let ordenes;
  
  if (hasFilters) {
    ordenes = appState.filteredProformas || [];
    ordenes = ordenes.filter((p) => p.version === "ajustada");
  } else {
    ordenes = appState.data.proformas.filter((p) => p.version === "ajustada");
  }

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Órdenes de Trabajo</h2>
                <span class="text-muted">Proformas aprobadas por el seguro</span>
            </div>

            ${renderAdvancedSearch()}

            <div class="card">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Placa</th>
                                <th>Fecha</th>
                                <th>Creado Por</th>
                                <th>Proforma Original</th>
                                <th>Estado</th>
                                <th class="text-right">Total Original</th>
                                <th class="text-right">Total Aprobado</th>
                                <th class="text-right">Diferencia</th>
                                <th class="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${ordenes
                              .map((orden) => {
                                const original = appState.data.proformas.find(
                                  (p) => p.id === orden.proformaOriginalId,
                                );
                                const diferencia = original
                                  ? orden.total - original.total
                                  : 0;
                                return `
                                    <tr>
                                        <td class="font-bold">${orden.numero}</td>
                                        <td><span class="font-mono text-accent">${orden.placa}</span></td>
                                        <td class="text-muted">${orden.fecha}</td>
                                        <td class="text-muted">${orden.creadoPor?.nombre || "N/A"}</td>
                                        <td class="text-muted">${original?.numero || "-"}</td>
                                        <td><span class="badge badge-success">Orden Generada</span></td>
                                        <td class="text-right text-muted">${original ? formatCurrency(original.total) : "-"}</td>
                                        <td class="text-right font-bold text-success">${formatCurrency(orden.total)}</td>
                                        <td class="text-right font-bold ${diferencia < 0 ? "text-danger" : "text-muted"}">
                                            ${diferencia < 0 ? "-" + formatCurrency(Math.abs(diferencia)) : formatCurrency(0)}
                                        </td>
                                        <td class="text-right">
                                            <button class="btn-icon" onclick="downloadProformaExcel(${orden.id})" title="Descargar Excel">${icons.download}</button>
                                            <button class="btn-icon" onclick="downloadProformaPDF(${orden.id})" title="Descargar PDF">${icons.file}</button>
                                        </td>
                                    </tr>
                                `;
                              })
                              .join("")}
                        </tbody>
                    </table>
                    ${ordenes.length === 0 ? '<div class="empty-state">No hay órdenes de trabajo registradas</div>' : ""}
                </div>
            </div>
        </div>
    `;
}

function renderGastos() {
    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Gastos y Órdenes de Compra</h2>
            </div>

            ${renderAdvancedSearch()}

            <div class="card">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Orden</th>
                                <th>Placa</th>
                                <th>Concepto</th>
                                <th>Tipo</th>
                                <th>Proveedor/Trabajador</th>
                                <th>Fecha</th>
                                <th class="text-right">Monto</th>
                                <th class="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(appState.filteredGastos &&
                            appState.filteredGastos.length >= 0
                              ? appState.filteredGastos
                              : appState.data.gastos
                            )
                              .map(
                                (gasto) => `
                                <tr>
                                    <td class="font-bold">${gasto.ordenCompra}</td>
                                    <td><span class="font-mono text-accent">${gasto.placa}</span></td>
                                    <td>${gasto.concepto}</td>
                                    <td><span class="badge ${getTipoBadgeClass(gasto.tipo)}">${getTipoLabel(gasto.tipo)}</span></td>
                                    <td class="text-muted">${gasto.proveedor || gasto.trabajador || "-"}</td>
                                    <td class="text-muted">${gasto.fecha}</td>
                                    <td class="text-right font-bold text-danger">${formatCurrency(gasto.monto)}</td>
                                    <td class="text-right">
                                        <button class="btn-icon" onclick="downloadOrdenCompraExcel(${gasto.id})" title="Descargar Excel">${icons.download}</button>
                                        <button class="btn-icon" onclick="downloadOrdenCompraPDF(${gasto.id})" title="Descargar PDF">${icons.file}</button>
                                    </td>
                                </tr>
                            `,
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderKanban() {
  let vehicles =
    appState.selectedSucursal === "Todas"
      ? appState.data.vehicles
      : appState.data.vehicles.filter(
          (v) => v.sucursal === appState.selectedSucursal,
        );

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Flujo de Trabajo</h2>
                <span class="text-muted">Pizarrón de seguimiento de vehículos</span>
            </div>

            ${renderAdvancedSearch()}

            <div class="kanban-board">
                ${etapasProceso
                  .map((etapa) => {
                    const vehiculosEtapa = vehicles.filter(
                      (v) => getEtapaFromEstado(v.estado) === etapa.id,
                    );
                    return `
                        <div class="kanban-column" data-etapa="${etapa.id}">
                            <div class="kanban-header" style="border-left: 4px solid ${etapa.color};">
                                <div class="kanban-header-title">
                                    ${etapa.icon}
                                    <h3>${etapa.nombre}</h3>
                                    </div>
                                <span class="kanban-count">${vehiculosEtapa.length}</span>
                                </div>
                            <div class="kanban-body" ondrop="dropVehicle(event)" ondragover="allowDrop(event)">
                                ${vehiculosEtapa
                                  .map((vehicle) => {
                                    const balance = getBalanceByVehicle(
                                      vehicle.id,
                                    );
                                    return `
                                        <div class="kanban-card" draggable="true" ondragstart="dragVehicle(event, ${vehicle.id})" onclick="viewVehicleDetail(${vehicle.id})">
                                            <div class="kanban-card-header">
                                                <span class="font-mono font-bold text-accent">${vehicle.placa}</span>
                                <span class="badge ${getStatusBadgeClass(vehicle.estado)}">${vehicle.estado}</span>
                            </div>
                                            <div class="kanban-card-body">
                                                <p class="text-muted" style="font-size: 0.75rem;">${vehicle.marca} ${vehicle.modelo}</p>
                                                <p class="text-muted" style="font-size: 0.75rem;">${vehicle.cliente.nombre}</p>
                                                ${
                                                  balance.ingresos > 0
                                                    ? `
                                                    <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border-color);">
                                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Balance:</p>
                                                        <p class="font-bold ${balance.balance >= 0 ? "text-success" : "text-danger"}" style="font-size: 0.875rem;">
                                                            ${formatCurrency(balance.balance)}
                                                        </p>
                                </div>
                                                `
                                                    : ""
                                                }
                                </div>
                                </div>
                                    `;
                                  })
                                  .join("")}
                            </div>
                        </div>
                    `;
                  })
                  .join("")}
            </div>
        </div>
    `;
}

function renderFacturas() {
  const vehiculosFacturables = appState.data.vehicles.filter((v) => {
    return appState.data.proformas.some(
      (p) => p.vehiculoId === v.id && p.version === "ajustada",
    );
    });

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Facturación por Consolidado</h2>
                <button class="btn btn-primary">
                    ${icons.plus} Nueva Factura
                </button>
            </div>

            ${renderAdvancedSearch()}

            <div class="card mb-6">
                <div class="card-header">
                    <h3 class="card-title">Vehículos Listos para Facturar</h3>
                </div>
                <div class="card-body" style="padding: 20px;">
                    ${vehiculosFacturables
                      .map((vehicle) => {
                        const ordenTrabajo = appState.data.proformas.find(
                          (p) =>
                            p.vehiculoId === vehicle.id &&
                            p.version === "ajustada",
                        );
                        const consolidado = consolidateItems(
                          ordenTrabajo?.items || [],
                        );
                        return `
                            <div class="factura-item">
                                <div class="factura-item-left">
                                    <input type="checkbox" id="factura-${vehicle.id}">
                                    <div>
                                        <div style="display: flex; align-items: center; gap: 8px;">
                                            <span class="font-mono font-bold text-accent">${vehicle.placa}</span>
                                            <span class="text-muted">-</span>
                                            <span>${vehicle.cliente.nombre}</span>
                                        </div>
                                        <p class="text-muted" style="font-size: 0.875rem;">
                                            ${vehicle.tieneSeguro ? vehicle.seguro.nombre : "Cliente particular"}
                                        </p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <p class="font-bold" style="font-size: 1.125rem;">${formatCurrency(ordenTrabajo?.total || 0)}</p>
                                    <p class="text-muted" style="font-size: 0.875rem;">Orden: ${ordenTrabajo?.numero || "-"}</p>
                                </div>
                            </div>
                        `;
                      })
                      .join("")}

                    <div class="factura-total-section">
                        <span>Total seleccionado:</span>
                        <span>$0.00</span>
                    </div>

                    <button class="btn btn-success" style="width: 100%; justify-content: center; margin-top: 16px;">
                        ${icons.receipt} Generar Factura Consolidada
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Historial de Facturas</h3>
                </div>
                <div class="card-body">
                    <div class="empty-state">No hay facturas registradas</div>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// NUEVA VISTA: INFORMES POR SUCURSAL (PUNTO 8)
// ============================================
/**function renderInformes() {
  const sucursales = ["Quito Norte", "Quito Sur", "Guayaquil"];
  const mesActual = new Date().getMonth() + 1;
  const anioActual = new Date().getFullYear();

  return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Informes de Ventas por Sucursal</h2>
                <button class="btn btn-primary" onclick="downloadInformesExcel()">
                    ${icons.download} Descargar Todos
                </button>
            </div>

            ${renderAdvancedSearch()}

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 24px;">
                ${sucursales
                  .map((sucursal) => {
                    const vehiculosSucursal = appState.data.vehicles.filter(
                      (v) => v.sucursal === sucursal,
                    );
                    const reparados = vehiculosSucursal.filter(
                      (v) => v.estado === "Finalizado",
                    ).length;
                    const enProceso = vehiculosSucursal.filter(
                      (v) => v.estado === "En reparación",
                    ).length;
                    const totalIngresos = vehiculosSucursal.reduce(
                      (sum, v) => sum + getBalanceByVehicle(v.id).ingresos,
                      0,
                    );

                    return `
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">${sucursal}</h3>
                                <button class="btn btn-link" onclick="downloadInformeExcel('${sucursal}')">
                                    ${icons.download}
                                </button>
                            </div>
                            <div class="card-body">
                                <div class="info-row" style="margin-bottom: 8px;">
                                    <span>Total vehículos:</span>
                                    <span class="font-bold">${vehiculosSucursal.length}</span>
                                </div>
                                <div class="info-row" style="margin-bottom: 8px;">
                                    <span>Reparados:</span>
                                    <span class="text-success font-bold">${reparados}</span>
                                </div>
                                <div class="info-row" style="margin-bottom: 12px;">
                                    <span>En proceso:</span>
                                    <span class="text-warning font-bold">${enProceso}</span>
                                </div>
                                <div style="border-top: 1px solid var(--border-color); padding-top: 12px;">
                                    <div class="info-row">
                                        <span>Ingresos:</span>
                                        <span class="text-success font-bold">${formatCurrency(totalIngresos)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                  })
                  .join("")}
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Detalle por Sucursal - ${mesActual}/${anioActual}</h3>
                </div>
                <div class="card-body">
                    ${sucursales
                      .map((sucursal) => {
                        const informe = generateInformeSucursal(
                          sucursal,
                          mesActual,
                          anioActual,
                        );
                        const totales = informe.totales;

                        return `
                            <div style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border-color);">
                                <h4 class="section-title" style="margin-bottom: 12px;">${sucursal}</h4>
                                <div class="table-container">
                                    <table class="table" style="font-size: 0.875rem;">
                                        <thead>
                                            <tr>
                                                <th>Placa</th>
                                                <th>Cliente</th>
                                                <th>Seguro / Bróker</th>
                                                <th>M.O. Vendida</th>
                                                <th>Repuestos</th>
                                                <th>TFT</th>
                                                <th class="text-right">Utilidad</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${informe.vehiculos
                                              .map(
                                                (v) => `
                                                <tr>
                                                    <td class="font-mono font-bold">${v.placa}</td>
                                                    <td>${v.cliente}</td>
                                                    <td><span class="text-muted" style="font-size: 0.75rem;">${v.broker !== "N/A" ? v.broker : v.seguro}</span></td>
                                                    <td>${formatCurrency(v.mano_obra_vendida)}</td>
                                                    <td>${formatCurrency(v.repuestos_vendidos)}</td>
                                                    <td>${formatCurrency(v.tft_vendido)}</td>
                                                    <td class="text-right ${v.utilidad >= 0 ? "text-success" : "text-danger"} font-bold">${formatCurrency(v.utilidad)}</td>
                                                </tr>
                                            `,
                                              )
                                              .join("")}
                                        </tbody>
                                    </table>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 16px;">
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Reparados</p>
                                        <p class="font-bold text-success">${totales.vehiculos_reparados}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Ingresos</p>
                                        <p class="font-bold text-success">${formatCurrency(totales.ingresos_total)}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Gastos</p>
                                        <p class="font-bold text-danger">${formatCurrency(totales.gastos_total)}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Utilidad</p>
                                        <p class="font-bold ${totales.utilidad_total >= 0 ? "text-success" : "text-danger"}">${formatCurrency(totales.utilidad_total)}</p>
                                    </div>
                                </div>
                            </div>
                        `;
                      })
                      .join("")}
                </div>
            </div>
        </div>
    `;
}**/

function renderInformes() {
  const sucursales = ["Quito Norte", "Quito Sur", "Guayaquil"];
  const mesActual = new Date().getMonth() + 1;
  const anioActual = new Date().getFullYear();

  return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Informes de Ventas por Sucursal</h2>
                <button class="btn btn-primary" onclick="downloadInformesExcel()">
                    ${icons.download} Descargar Todos
                </button>
            </div>

            ${renderAdvancedSearch1()}

            <!-- ============================================ -->
            <!-- DETALLE POR SUCURSAL -->
            <!-- Tabla detallada con información de cada vehículo -->
            <!-- ============================================ -->
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Detalle por Sucursal - ${mesActual}/${anioActual}</h3>
                </div>
                <div class="card-body">
                    ${sucursales
                      .map((sucursal) => {
                        // Generar informe completo de la sucursal
                        const informe = generateInformeSucursal(
                          sucursal,
                          mesActual,
                          anioActual,
                        );
                        const totales = informe.totales;

                        return `
                            <div style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border-color);">
                                <h4 class="section-title" style="margin-bottom: 12px;">${sucursal}</h4>
                                
                                <!-- Tabla de vehículos por sucursal -->
                                <div class="table-container">
                                    <table class="table" style="font-size: 0.875rem;">
                                        <thead>
                                            <tr>
                                                <th>Placa</th>
                                                <th>Cliente</th>
                                                <th>Seguro / Bróker</th>
                                                <th>M.O. Vendida</th> <!-- Mano de Obra -->
                                                <th>Repuestos</th>
                                                <th>TFT</th> <!-- Trabajos Fuera del Taller -->
                                                <th class="text-right">Utilidad</th>
                                                <th class="text-center">Acciones</th> <!-- Columna para botón Excel -->
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${informe.vehiculos
                                              .map(
                                                (v) => `
                                                <tr>
                                                    <!-- Placa del vehículo -->
                                                    <td class="font-mono font-bold">${v.placa}</td>
                                                    
                                                    <!-- Nombre del cliente -->
                                                    <td>${v.cliente}</td>
                                                    
                                                    <!-- Bróker o Seguro (prioridad al bróker) -->
                                                    <td><span class="text-muted" style="font-size: 0.75rem;">${v.broker !== "N/A" ? v.broker : v.seguro}</span></td>
                                                    
                                                    <!-- Mano de Obra vendida -->
                                                    <td>${formatCurrency(v.mano_obra_vendida)}</td>
                                                    
                                                    <!-- Repuestos vendidos -->
                                                    <td>${formatCurrency(v.repuestos_vendidos)}</td>
                                                    
                                                    <!-- Trabajos Fuera del Taller -->
                                                    <td>${formatCurrency(v.tft_vendido)}</td>
                                                    
                                                    <!-- Utilidad (verde si positivo, rojo si negativo) -->
                                                    <td class="text-right ${v.utilidad >= 0 ? "text-success" : "text-danger"} font-bold">${formatCurrency(v.utilidad)}</td>
                                                    
                                                    <!-- Botón para descargar Excel individual del vehículo -->
                                                    <td class="text-center">
                                                        <button class="btn btn-sm btn-link" onclick="downloadVehiculoExcel('${v.placa}')" title="Descargar Excel de este vehículo">
                                                            ${icons.download}
                                                        </button>
                                                    </td>
                                                </tr>
                                            `,
                                              )
                                              .join("")}
                                        </tbody>
                                    </table>
                                </div>
                                
                                <!-- ============================================ -->
                                <!-- TOTALES POR SUCURSAL -->
                                <!-- Grid con resumen de reparados, ingresos, gastos y utilidad -->
                                <!-- ============================================ -->
                                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 16px;">
                                    <!-- Vehículos reparados -->
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Reparados</p>
                                        <p class="font-bold text-success">${totales.vehiculos_reparados}</p>
                                    </div>
                                    
                                    <!-- Ingresos totales -->
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Ingresos</p>
                                        <p class="font-bold text-success">${formatCurrency(totales.ingresos_total)}</p>
                                    </div>
                                    
                                    <!-- Gastos totales -->
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Gastos</p>
                                        <p class="font-bold text-danger">${formatCurrency(totales.gastos_total)}</p>
                                    </div>
                                    
                                    <!-- Utilidad neta -->
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Utilidad</p>
                                        <p class="font-bold ${totales.utilidad_total >= 0 ? "text-success" : "text-danger"}">${formatCurrency(totales.utilidad_total)}</p>
                                    </div>
                                </div>
                            </div>
                        `;
                      })
                      .join("")}
                </div>
            </div>
        </div>
    `;
}

// FUNCIÓN PARA DESCARGAR EXCEL DE UN VEHÍCULO INDIVIDUAL

function downloadVehiculoExcel(placa) {
  // Buscar el vehículo por placa
  const vehiculo = appState.data.vehicles.find(v => v.placa === placa);
  if (!vehiculo) {
    alert('Vehículo no encontrado');
    return;
  }

  // Obtener balance del vehículo
  const balance = getBalanceDetallado(vehiculo.id);
  
  // Crear datos para Excel
  const data = [
    ['INFORME DETALLADO DEL VEHÍCULO'],
    ['Placa:', vehiculo.placa],
    ['Cliente:', vehiculo.cliente.nombre],
    ['Vehículo:', `${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.anio}`],
    ['Color:', vehiculo.color],
    ['Sucursal:', vehiculo.sucursal],
    ['Estado:', vehiculo.estado],
    ['Fecha Ingreso:', vehiculo.fechaIngreso],
    [''],
    ['INFORMACIÓN DEL SEGURO'],
    ['Aseguradora:', vehiculo.tieneSeguro ? vehiculo.seguro.nombre : 'Cliente Particular'],
    ['Bróker:', vehiculo.tieneSeguro && vehiculo.seguro.broker ? vehiculo.seguro.broker : 'N/A'],
    ['Póliza:', vehiculo.tieneSeguro ? vehiculo.seguro.poliza : 'N/A'],
    [''],
    ['DETALLE DE GASTOS'],
    ['Categoría', 'Concepto', 'Monto'],
  ];

  // Agregar gastos por categoría
  balance.detalleGastos.forEach(categoria => {
    data.push([categoria.categoria, '', formatCurrency(categoria.total)]);
    categoria.items.forEach(item => {
      data.push(['', item.concepto, formatCurrency(item.monto)]);
    });
  });

  data.push(['']);
  data.push(['RESUMEN FINANCIERO']);
  data.push(['Ingresos Cobrados:', formatCurrency(balance.ingresosCobrados)]);
  data.push(['Gastos Totales:', formatCurrency(balance.totalGastos)]);
  data.push(['Utilidad Neta:', formatCurrency(balance.balance)]);
  data.push(['Margen:', `${balance.margen}%`]);
  data.push(['Estado:', balance.estado_rentabilidad]);

  // Crear workbook
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);

  // Ajustar anchos de columna
  ws['!cols'] = [
    { wch: 25 },
    { wch: 40 },
    { wch: 15 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, `Vehículo ${placa}`);
  XLSX.writeFile(wb, `Vehiculo_${placa}_Detalle.xlsx`);
}

// ============================================
// NUEVA VISTA: ANÁLISIS COMERCIAL (PUNTO 12)
// ============================================
function renderAnalisisComercialView() {
  const sucursal =
    appState.selectedSucursal === "Todas" ? "Todas" : appState.selectedSucursal;
  const analisis = getAnalisisComercial(sucursal);

  return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Análisis Comercial</h2>
                <span class="text-muted">${analisis.sucursal}</span>
            </div>

            ${renderAdvancedSearch()}

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Total Proformas</p>
                            <p>${analisis.total_proformas}</p>
                        </div>
                        <div class="stat-icon orange">${icons.fileText}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Proformas Aprobadas</p>
                            <p class="text-success">${analisis.proformas_aprobadas}</p>
                        </div>
                        <div class="stat-icon green">${icons.check}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Pendientes</p>
                            <p class="text-warning">${analisis.proformas_pendientes}</p>
                        </div>
                        <div class="stat-icon amber">${icons.alert}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Tasa de Aprobación</p>
                            <p>${analisis.total_proformas > 0 ? ((analisis.proformas_aprobadas / analisis.total_proformas) * 100).toFixed(1) : 0}%</p>
                        </div>
                        <div class="stat-icon blue">${icons.trendingUp}</div>
                    </div>
                </div>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Vehículos Reparados</p>
                            <p class="text-success">${analisis.reparados_facturados}</p>
                        </div>
                        <div class="stat-icon green">${icons.check}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>En Reparación</p>
                            <p class="text-warning">${analisis.en_reparacion}</p>
                        </div>
                        <div class="stat-icon amber">${icons.edit}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Esperando Aprobación</p>
                            <p class="text-info">${analisis.esperando_aprobacion}</p>
                        </div>
                        <div class="stat-icon cyan">${icons.alert}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-header">
                        <div class="stat-card-info">
                            <p>Total Vehículos</p>
                            <p>${analisis.total_vehiculos}</p>
                        </div>
                        <div class="stat-icon purple">${icons.car}</div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Estado Financiero</h3>
                </div>
                <div class="card-body">
                    <div class="balance-grid">
                        <div class="balance-card income">
                            <p>Ingresos Esperados</p>
                            <p>${formatCurrency(analisis.ingresos_esperados)}</p>
                        </div>
                        <div class="balance-card expense">
                            <p>Gastos Incurridos</p>
                            <p>${formatCurrency(analisis.gastos_incurridos)}</p>
                        </div>
                        <div class="balance-card profit">
                            <p>Utilidad Neta</p>
                            <p>${formatCurrency(analisis.utilidad_neta)}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Vehículos por Etapa</h3>
                </div>
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px;">
                        ${analisis.por_etapa
                          .map(
                            (etapa) => `
                            <div style="padding: 16px; background: var(--bg-secondary); border-radius: 6px; text-align: center;">
                                <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 8px;">${etapa.etapa}</p>
                                <p class="font-bold" style="font-size: 1.5rem;">${etapa.cantidad}</p>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// NUEVA VISTA: DIAGNÓSTICO GASTOS VS INGRESOS (PUNTO 11)
// ============================================
/*function renderDiagnosticoView() {
  const sucursal =
    appState.selectedSucursal === "Todas"
      ? appState.data.vehicles
      : appState.data.vehicles.filter(
          (v) => v.sucursal === appState.selectedSucursal,
        );

  return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Diagnóstico de Gastos vs Ingresos</h2>
                <span class="text-muted">Análisis detallado por vehículo</span>
            </div>

            ${renderAdvancedSearch()}

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Detalle por Vehículo</h3>
                </div>
                <div class="card-body">
                    ${sucursal
                      .map((vehicle) => {
                        const balance = getBalanceDetallado(vehicle.id);
                        return `
                            <div style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border-color);">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                                    <div>
                                        <h4 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 4px;">
                                            ${vehicle.placa} - ${vehicle.cliente.nombre}
                                        </h4>
                                        <p class="text-muted">${vehicle.marca} ${vehicle.modelo} ${vehicle.anio}</p>
                                    </div>
                                    <span class="badge ${balance.estado_rentabilidad === "Rentable" ? "badge-success" : "badge-danger"}">
                                        ${balance.estado_rentabilidad}
                                    </span>
                                </div>

                                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px;">
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px;">COBRADO</p>
                                        <p class="font-bold text-success" style="font-size: 1.125rem;">${formatCurrency(balance.ingresosCobrados)}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px;">GASTADO</p>
                                        <p class="font-bold text-danger" style="font-size: 1.125rem;">${formatCurrency(balance.totalGastos)}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px;">UTILIDAD</p>
                                        <p class="font-bold ${balance.balance >= 0 ? "text-success" : "text-danger"}" style="font-size: 1.125rem;">${formatCurrency(balance.balance)}</p>
                                    </div>
                                    <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px;">
                                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px;">MARGEN</p>
                                        <p class="font-bold" style="font-size: 1.125rem;">${balance.margen}%</p>
                                    </div>
                                </div>

                                <div>
                                    <p style="font-size: 0.875rem; font-weight: 600; margin-bottom: 8px;">Detalle de Gastos:</p>
                                    ${balance.detalleGastos
                                      .map(
                                        (detalle) => `
                                        <div style="margin-bottom: 12px; padding: 8px; background: var(--bg-secondary); border-radius: 6px;">
                                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                                                <span style="font-weight: 500;">${detalle.categoria}</span>
                                                <span class="font-bold text-danger">${formatCurrency(detalle.total)}</span>
                                            </div>
                                            <div style="display: grid; gap: 4px;">
                                                ${detalle.items
                                                  .map(
                                                    (item) => `
                                                    <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary);">
                                                        <span>${item.concepto}</span>
                                                        <span>${formatCurrency(item.monto)}</span>
                                                    </div>
                                                `,
                                                  )
                                                  .join("")}
                                            </div>
                                        </div>
                                    `,
                                      )
                                      .join("")}
                                </div>
                            </div>
                        `;
                      })
                      .join("")}
                </div>
            </div>
        </div>
    `;
}**/
function renderDiagnosticoView() {

  // =========================
  // VEHÍCULOS POR SUCURSAL
  // =========================
  const vehiculos =
    appState.selectedSucursal === "Todas"
      ? appState.data.vehicles
      : appState.data.vehicles.filter(
          (v) => v.sucursal === appState.selectedSucursal
        );

  // =========================
  // ANÁLISIS COMERCIAL
  // =========================
  const sucursalAnalisis =
    appState.selectedSucursal === "Todas"
      ? "Todas"
      : appState.selectedSucursal;

  const analisis = getAnalisisComercial(sucursalAnalisis);

  // =========================
  // RENDER
  // =========================
  return `
    <div class="fade-in">

        <!-- HEADER -->
        <div class="page-header">
            <h2 class="page-title">Diagnóstico de Gastos vs Ingresos</h2>
            <span class="text-muted">Análisis detallado por vehículo</span>
        </div>

        <!-- 1️⃣ ESTADO FINANCIERO -->
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Estado Financiero</h3>
            </div>
            <div class="card-body">
                <div class="balance-grid">
                    <div class="balance-card income">
                        <p>Ingresos Esperados</p>
                        <p>${formatCurrency(analisis.ingresos_esperados)}</p>
                    </div>
                    <div class="balance-card expense">
                        <p>Gastos Incurridos</p>
                        <p>${formatCurrency(analisis.gastos_incurridos)}</p>
                    </div>
                    <div class="balance-card profit">
                        <p>Utilidad Neta</p>
                        <p>${formatCurrency(analisis.utilidad_neta)}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2️⃣ VEHÍCULOS POR ETAPA -->
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Vehículos por Etapa</h3>
            </div>
            <div class="card-body">
                <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px;">
                    ${analisis.por_etapa.map(etapa => `
                        <div style="padding:16px; background:var(--bg-secondary); border-radius:6px; text-align:center;">
                            <p style="font-size:0.875rem; color:var(--text-secondary); margin-bottom:8px;">
                                ${etapa.etapa}
                            </p>
                            <p class="font-bold" style="font-size:1.5rem;">
                                ${etapa.cantidad}
                            </p>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>

        <!-- 3️⃣ BUSCADOR DIAGNÓSTICO -->
        ${renderAdvancedSearch()}

        <!-- 4️⃣ DETALLE POR VEHÍCULO -->
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Detalle por Vehículo</h3>
            </div>
            <div class="card-body">
                ${vehiculos.map(vehicle => {

                  const balance = getBalanceDetallado(vehicle.id);

                  return `
                    <div style="margin-bottom:24px; padding-bottom:24px; border-bottom:1px solid var(--border-color);">

                        <!-- HEADER VEHÍCULO -->
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <div>
                                <h4 style="font-size:1.125rem; font-weight:600;">
                                    ${vehicle.placa} - ${vehicle.cliente.nombre}
                                </h4>
                                <p class="text-muted">
                                    ${vehicle.marca} ${vehicle.modelo} ${vehicle.anio}
                                </p>
                            </div>
                            <span class="badge ${
                              balance.estado_rentabilidad === "Rentable"
                                ? "badge-success"
                                : "badge-danger"
                            }">
                                ${balance.estado_rentabilidad}
                            </span>
                        </div>

                        <!-- RESUMEN FINANCIERO VEHÍCULO -->
                        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-bottom:16px;">
                            <div class="balance-card income">
                                <p>COBRADO</p>
                                <p>${formatCurrency(balance.ingresosCobrados)}</p>
                            </div>
                            <div class="balance-card expense">
                                <p>GASTADO</p>
                                <p>${formatCurrency(balance.totalGastos)}</p>
                            </div>
                            <div class="balance-card profit">
                                <p>UTILIDAD</p>
                                <p>${formatCurrency(balance.balance)}</p>
                            </div>
                            <div class="balance-card">
                                <p>MARGEN</p>
                                <p>${balance.margen}%</p>
                            </div>
                        </div>

                        <!-- DETALLE DE GASTOS -->
                        <p style="font-size:0.875rem; font-weight:600; margin-bottom:8px;">
                            Detalle de Gastos
                        </p>

                        ${balance.detalleGastos.map(detalle => `
                            <div style="margin-bottom:12px; padding:8px; background:var(--bg-secondary); border-radius:6px;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                                    <span style="font-weight:500;">
                                        ${detalle.categoria}
                                    </span>
                                    <span class="font-bold text-danger">
                                        ${formatCurrency(detalle.total)}
                                    </span>
                                </div>

                                <div style="display:grid; gap:4px;">
                                    ${detalle.items.map(item => `
                                        <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary);">
                                            <span>${item.concepto}</span>
                                            <span>${formatCurrency(item.monto)}</span>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        `).join("")}

                    </div>
                  `;
                }).join("")}
            </div>
        </div>

    </div>
  `;
}

// ============================================
// NUEVA VISTA: CONTROL DE ACCESO Y PERMISOS (PUNTO 10)
// ============================================
function renderControlAcceso() {
  const usuariosActivos = appState.data.usuarios.filter((u) => u.activo);

  return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Control de Acceso y Permisos</h2>
                <button class="btn btn-primary" onclick="openModal('newUsuario')">
                    ${icons.plus} Nuevo Usuario
                </button>
            </div>

            ${renderAdvancedSearch()}

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Usuarios del Sistema</h3>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Rol</th>
                                    <th>Sucursales Asignadas</th>
                                    <th>Estado</th>
                                    <th class="text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${usuariosActivos
                                  .map(
                                    (usuario) => `
                                    <tr>
                                        <td class="font-bold">${usuario.nombre}</td>
                                        <td class="text-muted">${usuario.email}</td>
                                        <td>
                                            <span class="badge ${usuario.rol === "administrador" ? "badge-success" : "badge-info"}">
                                                ${usuario.rol === "administrador" ? "Administrador" : "Asesor"}
                                            </span>
                                        </td>
                                        <td class="text-muted">${usuario.sucursales.join(", ")}</td>
                                        <td>
                                            <span class="badge badge-success">Activo</span>
                                        </td>
                                        <td class="text-right">
                                            <button class="btn-icon" onclick="editUsuario(${usuario.id})" title="Editar">${icons.edit}</button>
                                            <button class="btn-icon" onclick="desactivarUsuario(${usuario.id})" title="Desactivar">${icons.trash}</button>
                                        </td>
                                    </tr>
                                `,
                                  )
                                  .join("")}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="card mt-6">
                <div class="card-header">
                    <h3 class="card-title">Descripción de Roles</h3>
                </div>
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
                        <div style="padding: 16px; background: var(--bg-secondary); border-radius: 6px; border-left: 3px solid var(--success);">
                            <h4 style="margin-bottom: 8px;">👨‍💼 Administrador</h4>
                            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 12px;">
                                Acceso completo a todas las sucursales y módulos.
                            </p>
                            <ul style="font-size: 0.875rem; color: var(--text-secondary); list-style: none;">
                                <li>✓ Ver todos los vehículos</li>
                                <li>✓ Gestionar informes por sucursal</li>
                                <li>✓ Administrar usuarios</li>
                                <li>✓ Ver análisis consolidado</li>
                            </ul>
                        </div>
                        <div style="padding: 16px; background: var(--bg-secondary); border-radius: 6px; border-left: 3px solid var(--info);">
                            <h4 style="margin-bottom: 8px;">👤 Asesor</h4>
                            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 12px;">
                                Acceso limitado a su sucursal asignada.
                            </p>
                            <ul style="font-size: 0.875rem; color: var(--text-secondary); list-style: none;">
                                <li>✓ Ver vehículos de su sucursal</li>
                                <li>✓ Crear proformas y órdenes</li>
                                <li>✓ Registrar gastos</li>
                                <li>✗ Ver otras sucursales</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function editUsuario(usuarioId) {
  alert("Función en desarrollo: Editar usuario " + usuarioId);
}

function desactivarUsuario(usuarioId) {
  const usuario = appState.data.usuarios.find((u) => u.id === usuarioId);
  if (confirm(`¿Desactivar usuario ${usuario.nombre}?`)) {
    usuario.activo = false;
    render();
  }
}

// ============================================
// MODALES
// ============================================
function renderNewVehicleModal() {
    return `
        <div class="modal-header">
            <div>
                <h2>Registrar Nuevo Vehículo</h2>
            </div>
            <button class="modal-close" onclick="closeModal()">${icons.x}</button>
        </div>
        <div class="modal-body">
            <form id="vehicleForm">
                <div class="section-title">${icons.car} Datos del Vehículo</div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Placa *</label>
                        <input type="text" class="form-input" id="v_placa" placeholder="ABC-1234" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Sucursal *</label>
                        <select class="form-select" id="v_sucursal">
                            <option value="Quito Norte">Quito Norte</option>
                            <option value="Quito Sur">Quito Sur</option>
                            <option value="Guayaquil">Guayaquil</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Marca</label>
                        <input type="text" class="form-input" id="v_marca" placeholder="Toyota">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Modelo</label>
                        <input type="text" class="form-input" id="v_modelo" placeholder="Corolla">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Año</label>
                        <input type="number" class="form-input" id="v_anio" placeholder="2024">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Color</label>
                        <input type="text" class="form-input" id="v_color" placeholder="Blanco">
                    </div>
                </div>

                <div class="section-title mt-6">${icons.users} Datos del Cliente</div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Nombre *</label>
                        <input type="text" class="form-input" id="v_cliente_nombre" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Cédula/RUC</label>
                        <input type="text" class="form-input" id="v_cliente_cedula">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Teléfono</label>
                        <input type="text" class="form-input" id="v_cliente_telefono">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="v_cliente_email">
                    </div>
                </div>

                <div class="section-title mt-6">
                    ${icons.shield} Datos del Seguro
                    <label class="form-checkbox" style="margin-left: auto; font-weight: normal;">
                        <input type="checkbox" id="v_tiene_seguro" onchange="toggleSeguroFields()">
                        <span>Tiene seguro</span>
                    </label>
                </div>
                <div id="seguroFields" style="display: none;">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Aseguradora</label>
                            <input type="text" class="form-input" id="v_seguro_nombre">
                        </div>
                        <div class="form-group">
                            <label class="form-label">No. Póliza</label>
                            <input type="text" class="form-input" id="v_seguro_poliza">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Nombre del Bróker</label>
                            <input type="text" class="form-input" id="v_seguro_broker" placeholder="Nombre del bróker del seguro">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contacto</label>
                            <input type="text" class="form-input" id="v_seguro_contacto">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Teléfono Seguro</label>
                            <input type="text" class="form-input" id="v_seguro_telefono">
                        </div>
                    </div>
                </div>

                <div class="form-group mt-6">
                    <label class="form-label">Descripción de Daños</label>
                    <textarea class="form-textarea" id="v_descripcion" placeholder="Describa los daños del vehículo..."></textarea>
                </div>

                <div class="section-title mt-6">${icons.alert} Ficha Técnica - Partes Afectadas</div>
                <div class="partes-afectadas" id="partesAfectadas">
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="parachoque_delantero"><span>Parachoque Delantero</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="parachoque_trasero"><span>Parachoque Trasero</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="guardafango_izquierdo"><span>Guardafango Izquierdo</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="guardafango_derecho"><span>Guardafango Derecho</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="puerta_delanter_izq"><span>Puerta Delantera Izquierda</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="puerta_delanter_der"><span>Puerta Delantera Derecha</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="puerta_trasera_izq"><span>Puerta Trasera Izquierda</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="puerta_trasera_der"><span>Puerta Trasera Derecha</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="capot"><span>Capot</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="maletero"><span>Maletero</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="techo"><span>Techo</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="luces_delanteras"><span>Luces Delanteras</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="luces_traseras"><span>Luces Traseras</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="parabrisas"><span>Parabrisas</span></label>
                    <label class="parte-checkbox"><input type="checkbox" name="partes" value="luneta_trasera"><span>Luneta Trasera</span></label>
                </div>

                <div class="section-title mt-6">${icons.alert} Bitácora de Llegada</div>
                <div class="bitacora-grid">
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_radio" name="bitacora"><span>Radio</span></label>
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_llantas" name="bitacora"><span>Llantas</span></label>
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_espejos" name="bitacora"><span>Espejos</span></label>
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_antena" name="bitacora"><span>Antena</span></label>
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_llaves" name="bitacora"><span>Llaves</span></label>
                    <label class="bitacora-item"><input type="checkbox" id="v_bitacora_documentos" name="bitacora"><span>Documentos</span></label>
                </div>

                <div class="form-group mt-4">
                    <label class="form-label">Detalle de la Bitácora (Si no encuentra en el checkbox)</label>
                    <textarea class="form-textarea" id="v_bitacora_detalle" placeholder="Describa detalles adicionales o elementos no listados en los checkboxes..."></textarea>
                </div>

                <div class="section-title mt-6">${icons.camera} Fotos del Vehículo (10-15 fotos)</div>
                <div class="foto-upload-grid" id="fotosGrid">
                    <div class="foto-upload-item" onclick="document.getElementById('fotoFrente').click()">
                        <span class="foto-label">Frente</span>
                        <input type="file" id="fotoFrente" accept="image/*" style="display:none" onchange="handleFotoUpload(this, 'frente')">
                    </div>
                    <div class="foto-upload-item" onclick="document.getElementById('fotoPosterior').click()">
                        <span class="foto-label">Posterior</span>
                        <input type="file" id="fotoPosterior" accept="image/*" style="display:none" onchange="handleFotoUpload(this, 'posterior')">
                    </div>
                    <div class="foto-upload-item" onclick="document.getElementById('fotoLadoIzq').click()">
                        <span class="foto-label">Lado Izquierdo</span>
                        <input type="file" id="fotoLadoIzq" accept="image/*" style="display:none" onchange="handleFotoUpload(this, 'lado_izq')">
                    </div>
                    <div class="foto-upload-item" onclick="document.getElementById('fotoLadoDer').click()">
                        <span class="foto-label">Lado Derecho</span>
                        <input type="file" id="fotoLadoDer" accept="image/*" style="display:none" onchange="handleFotoUpload(this, 'lado_der')">
                    </div>
                </div>
                <div class="file-upload-area" onclick="document.getElementById('fotosMultiples').click()" style="margin-top: 12px;">
                        ${icons.upload}
                    <p>Arrastra o haz clic para agregar más fotos (máx. 15)</p>
                    <input type="file" id="fotosMultiples" accept="image/*" multiple style="display:none" onchange="handleFotosMultiples(this)">
                </div>

                <div class="section-title mt-6">${icons.video} Videos del Vehículo (2-3 videos)</div>
                <div id="videosContainer" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
                    <div class="video-upload-item" onclick="document.getElementById('video1').click()">
                        <span>Video 1</span>
                        <input type="file" id="video1" accept="video/*" style="display:none" onchange="handleVideoUpload(this, 1)">
                    </div>
                    <div class="video-upload-item" onclick="document.getElementById('video2').click()">
                        <span>Video 2</span>
                        <input type="file" id="video2" accept="video/*" style="display:none" onchange="handleVideoUpload(this, 2)">
                    </div>
                    <div class="video-upload-item" onclick="document.getElementById('video3').click()">
                        <span>Video 3</span>
                        <input type="file" id="video3" accept="video/*" style="display:none" onchange="handleVideoUpload(this, 3)">
                    </div>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" onclick="saveVehicle()">
                ${icons.save} Guardar Vehículo
            </button>
        </div>
    `;
}

function renderProformaModal() {
    const vehicle = appState.selectedVehicle;
    return `
        <div class="modal-header">
            <div>
                <h2>Nueva Proforma</h2>
                <p>Vehículo: ${vehicle.placa} - ${vehicle.cliente.nombre}</p>
            </div>
            <button class="modal-close" onclick="closeModal()">${icons.x}</button>
        </div>
        <div class="modal-body">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <div class="section-title" style="margin-bottom: 0;">${icons.fileText} Items de la Proforma</div>
                <button class="btn btn-link" onclick="addProformaItem()">
                    ${icons.plus} Agregar item
                </button>
            </div>

            <div class="proforma-items" id="proformaItems">
                <div class="proforma-item" data-id="1">
                    <input type="text" class="form-input proforma-item-desc" placeholder="Descripción de la pieza o servicio">
                    <input type="number" class="form-input proforma-item-qty" placeholder="Cant." value="1" min="1" onchange="updateProformaSubtotal(this)">
                    <input type="number" class="form-input proforma-item-price" placeholder="Precio" value="0" min="0" onchange="updateProformaSubtotal(this)">
                    <div class="proforma-item-subtotal">$0.00</div>
                    <button class="btn-icon" onclick="removeProformaItem(this)">${icons.trash}</button>
                </div>
            </div>

            <div class="proforma-total">
                <span>Total Proforma:</span>
                <span id="proformaTotal">$0.00</span>
            </div>

            <div class="form-group mt-6">
                <label class="form-label">Observaciones</label>
                <textarea class="form-textarea" id="proformaObservaciones" placeholder="Observaciones adicionales..."></textarea>
            </div>

            <div class="info-section mt-4">
                <div class="info-section-title">${icons.camera} Evidencia adjunta del vehículo</div>
                <div style="display: flex; gap: 16px;">
                    <div class="vehicle-meta-item">${icons.camera} ${vehicle.fotos?.length || 0} fotos</div>
                    <div class="vehicle-meta-item">${icons.video} ${vehicle.videos?.length || 0} videos</div>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" onclick="saveProforma()">
                ${icons.save} Guardar Proforma
            </button>
        </div>
    `;
}

function renderOrdenTrabajoModal() {
    const proforma = appState.selectedProforma;
    return `
        <div class="modal-header">
            <div>
                <h2>Crear Orden de Trabajo</h2>
                <p>Ajustar proforma ${proforma.numero} - Total original: ${formatCurrency(proforma.total)}</p>
            </div>
            <button class="modal-close" onclick="closeModal()">${icons.x}</button>
        </div>
        <div class="modal-body">
            <div class="alert alert-info">
                Ajuste los precios o elimine items según los requerimientos del seguro. La proforma original se mantendrá guardada.
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <div class="section-title" style="margin-bottom: 0;">${icons.fileText} Items (ajustables)</div>
                <button class="btn btn-link" onclick="addProformaItem()">
                    ${icons.plus} Agregar item
                </button>
            </div>

            <div class="proforma-items" id="proformaItems">
                ${proforma.items
                  .map(
                    (item, index) => `
                    <div class="proforma-item" data-id="${item.id}">
                        <input type="text" class="form-input proforma-item-desc" placeholder="Descripción" value="${item.descripcion}">
                        <input type="number" class="form-input proforma-item-qty" placeholder="Cant." value="${item.cantidad}" min="1" onchange="updateProformaSubtotal(this)">
                        <input type="number" class="form-input proforma-item-price" placeholder="Precio" value="${item.precioUnitario}" min="0" onchange="updateProformaSubtotal(this)">
                        <div class="proforma-item-subtotal">${formatCurrency(item.subtotal)}</div>
                        <button class="btn-icon" onclick="removeProformaItem(this)">${icons.trash}</button>
                    </div>
                `,
                  )
                  .join("")}
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
                <div class="info-section">
                    <span class="text-muted" style="font-size: 0.875rem;">Total Original:</span>
                    <p class="font-bold" style="font-size: 1.25rem;">${formatCurrency(proforma.total)}</p>
                </div>
                <div class="proforma-total">
                    <span style="font-size: 0.875rem;">Total Aprobado:</span>
                    <span id="proformaTotal" style="font-size: 1.25rem;">${formatCurrency(proforma.total)}</span>
                </div>
            </div>

            <div class="form-group mt-6">
                <label class="form-label">Observaciones del ajuste</label>
                <textarea class="form-textarea" id="proformaObservaciones" placeholder="Razón de los ajustes realizados por el seguro...">${proforma.observaciones}</textarea>
            </div>

            <div class="section-title mt-6">${icons.file} Archivos de la Orden de Trabajo (5-7 archivos)</div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 12px;">
                <div style="padding: 12px; background: var(--bg-secondary); border-radius: 6px;">
                    <p style="font-size: 0.875rem; margin-bottom: 8px;">📋 Categoría</p>
                    <select class="form-select" id="archivoCategoria">
                        <option value="mano_obra">Mano de Obra</option>
                        <option value="repuestos">Repuestos</option>
                        <option value="alcances">Alcances</option>
                        <option value="externo">Repuestos Externos</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
            </div>
            <div class="file-upload-area" onclick="document.getElementById('archivosOrdenTrabajo').click()">
                ${icons.upload}
                <p>Arrastra o haz clic para cargar archivos del seguro</p>
                <span>Excel, PDF, Correos - Máximo 7 archivos</span>
                <input type="file" id="archivosOrdenTrabajo" accept=".xlsx,.xls,.pdf,.eml,.msg" multiple style="display:none" onchange="handleArchivosOrdenTrabajo(this)">
            </div>
            <div class="file-list" id="archivosList"></div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-success" onclick="saveOrdenTrabajo()">
                ${icons.check} Crear Orden de Trabajo
            </button>
        </div>
    `;
}

function renderGastoModal() {
    const vehicle = appState.selectedVehicle;
    return `
        <div class="modal-header">
            <div>
                <h2>Registrar Gasto</h2>
                <p>Vehículo: ${vehicle.placa}</p>
            </div>
            <button class="modal-close" onclick="closeModal()">${icons.x}</button>
        </div>
        <div class="modal-body">
            <div class="form-group">
                <label class="form-label">Tipo de gasto</label>
                <select class="form-select" id="g_tipo" onchange="toggleGastoFields()">
                    <option value="material">Material / Pintura</option>
                    <option value="repuesto">Repuesto / Pieza</option>
                    <option value="mano_obra">Pago a Trabajador</option>
                </select>
            </div>

            <div class="form-group">
                <label class="form-label">Concepto</label>
                <input type="text" class="form-input" id="g_concepto" placeholder="Descripción del gasto">
            </div>

            <div class="form-group">
                <label class="form-label">Monto ($)</label>
                <input type="number" class="form-input" id="g_monto" placeholder="0.00" min="0" step="0.01">
            </div>

            <div class="form-group">
                <label class="form-label">No. Orden de Compra</label>
                <input type="text" class="form-input" id="g_orden" placeholder="OC-001">
            </div>

            <div class="form-group" id="proveedorField">
                <label class="form-label">Proveedor</label>
                <input type="text" class="form-input" id="g_proveedor" placeholder="Nombre del proveedor">
            </div>

            <div class="form-group" id="trabajadorField" style="display: none;">
                <label class="form-label">Trabajador</label>
                <input type="text" class="form-input" id="g_trabajador" placeholder="Nombre del trabajador">
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" onclick="saveGasto()">
                ${icons.save} Registrar Gasto
            </button>
        </div>
    `;
}

// ============================================
// FUNCIONES DE NAVEGACIÓN Y MODALES
// ============================================
function renderAdvancedSearch() {
  return `
    <div class="search-advanced-container">
      <div class="search-filters">
        <div class="search-group">
          <input type="text" class="search-input" id="searchPlaca" placeholder="🔍 Buscar por placa..." />
        </div>
        <div class="search-group">
          <input type="text" class="search-input" id="searchCliente" placeholder="🔍 Buscar por cliente..." />
        </div>
        <div class="search-group">
          <input type="text" class="search-input" id="searchSeguro" placeholder="🔍 Buscar por seguro..." />
        </div>
        <div class="search-group">
          <input type="text" class="search-input" id="searchProforma" placeholder="🔍 Número de proforma..." />
        </div>
        <div class="search-group">
          <select class="search-input" id="filterEstado">
            <option value="">Todos los estados</option>
            <option value="Ingresado">Ingresado</option>
            <option value="Esperando aprobación">Esperando aprobación</option>
            <option value="Procesada por seguro">Procesada por seguro</option>
            <option value="Aprobada - Orden de trabajo">Aprobada - Orden de trabajo</option>
            <option value="En reparación">En reparación</option>
            <option value="Finalizado">Finalizado</option>
          </select>
        </div>
        <div class="search-group">
          <input type="date" class="search-input" id="filterFechaInicio" />
        </div>
        <div class="search-group">
          <input type="date" class="search-input" id="filterFechaFin" />
        </div>
        <button class="btn btn-primary" id="btnLimpiarFiltros" style="padding: 8px 16px; font-size: 0.875rem;">Limpiar filtros</button>
      </div>
    </div>
  `;
}

function renderAdvancedSearch1() {
  return `
    <div class="search-advanced-container">
      <div class="search-filters">
        <div class="search-group">
          <input type="text" class="search-input" id="searchPlaca" placeholder="🔍 Buscar por placa..." />
        </div>
        <div class="search-group">
          <input type="text" class="search-input" id="searchCliente" placeholder="🔍 Buscar por cliente..." />
        </div>
        <div class="search-group">
          <input type="text" class="search-input" id="searchSeguro" placeholder="🔍 Buscar por sucursal..." />
        </div>
       
        <div class="search-group">
          <select class="search-input" id="filterEstado">
            <option value="">Todos los estados</option>
            <option value="Ingresado">Ingresado</option>
            <option value="Esperando aprobación">Esperando aprobación</option>
            <option value="Procesada por seguro">Procesada por seguro</option>
            <option value="Aprobada - Orden de trabajo">Aprobada - Orden de trabajo</option>
            <option value="En reparación">En reparación</option>
            <option value="Finalizado">Finalizado</option>
          </select>
        </div>
        <div class="search-group">
          <input type="date" class="search-input" id="filterFechaInicio" />
        </div>
        <div class="search-group">
          <input type="date" class="search-input" id="filterFechaFin" />
        </div>
        <button class="btn btn-primary" id="btnLimpiarFiltros" style="padding: 8px 16px; font-size: 0.875rem;">Limpiar filtros</button>
      </div>
    </div>
  `;
}

// ============================================
// BÚSQUEDA AVANZADA Y FILTRADO
// ============================================
function attachSearchListeners() {
  const searchInputs = document.querySelectorAll(".search-input");
  const btnLimpiar = document.getElementById("btnLimpiarFiltros");

  if (!searchInputs.length) return;

  // Agregar event listeners a cada input de búsqueda
  searchInputs.forEach((input) => {
    input.addEventListener("input", () => applySearchFilters());
    input.addEventListener("change", () => applySearchFilters());
  });

  // Botón para limpiar filtros
  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      searchInputs.forEach((input) => {
        input.value = "";
      });
      // Limpiar estado de filtros
      appState.filteredVehicles = null;
      appState.filteredProformas = null;
      appState.filteredGastos = null;
      appState.searchTerm = "";
      // Re-renderizar para mostrar todos los datos
      render();
    });
  }
}

function applySearchFilters() {
  const searchPlaca =
    document.getElementById("searchPlaca")?.value?.toLowerCase() || "";
  const searchCliente =
    document.getElementById("searchCliente")?.value?.toLowerCase() || "";
  const searchSeguro =
    document.getElementById("searchSeguro")?.value?.toLowerCase() || "";
  const searchProforma =
    document.getElementById("searchProforma")?.value?.toLowerCase() || "";
  const filterEstado = document.getElementById("filterEstado")?.value || "";
  const filterFechaInicio =
    document.getElementById("filterFechaInicio")?.value || "";
  const filterFechaFin = document.getElementById("filterFechaFin")?.value || "";

  // Aplicar filtros a los vehículos
  let filteredVehicles = appState.data.vehicles.filter((vehicle) => {
    let match = true;

    if (searchPlaca && !vehicle.placa.toLowerCase().includes(searchPlaca))
      match = false;
    if (
      searchCliente &&
      !vehicle.cliente?.nombre?.toLowerCase().includes(searchCliente)
    )
      match = false;
    if (
      searchSeguro &&
      !vehicle.seguro?.nombre?.toLowerCase().includes(searchSeguro)
    )
      match = false;
    if (filterEstado && vehicle.estado !== filterEstado) match = false;

    if (filterFechaInicio && vehicle.fechaIngreso < filterFechaInicio)
      match = false;
    if (filterFechaFin && vehicle.fechaIngreso > filterFechaFin) match = false;

    if (
      appState.selectedSucursal !== "Todas" &&
      vehicle.sucursal !== appState.selectedSucursal
    ) {
      match = false;
    }

    return match;
  });

  // Aplicar filtros a las proformas
  let filteredProformas = appState.data.proformas.filter((proforma) => {
    let match = true;
    const vehicle = appState.data.vehicles.find(
      (v) => v.id === proforma.vehiculoId,
    );

    if (searchPlaca && !vehicle?.placa?.toLowerCase().includes(searchPlaca))
      match = false;
    if (
      searchCliente &&
      !vehicle?.cliente?.nombre?.toLowerCase().includes(searchCliente)
    )
      match = false;
    if (
      searchProforma &&
      !proforma.numero?.toString()?.includes(searchProforma)
    )
      match = false;
    if (filterEstado && proforma.estado !== filterEstado) match = false;

    if (filterFechaInicio && proforma.fecha < filterFechaInicio) match = false;
    if (filterFechaFin && proforma.fecha > filterFechaFin) match = false;

    if (
      appState.selectedSucursal !== "Todas" &&
      vehicle?.sucursal !== appState.selectedSucursal
    ) {
      match = false;
    }

    return match;
  });

  // Aplicar filtros a los gastos
  let filteredGastos = appState.data.gastos.filter((gasto) => {
    let match = true;
    const vehicle = appState.data.vehicles.find(
      (v) => v.id === gasto.vehiculoId,
    );

    if (searchPlaca && !vehicle?.placa?.toLowerCase().includes(searchPlaca))
      match = false;
    if (
      searchCliente &&
      !vehicle?.cliente?.nombre?.toLowerCase().includes(searchCliente)
    )
      match = false;
    if (filterFechaInicio && gasto.fecha < filterFechaInicio) match = false;
    if (filterFechaFin && gasto.fecha > filterFechaFin) match = false;

    if (
      appState.selectedSucursal !== "Todas" &&
      vehicle?.sucursal !== appState.selectedSucursal
    ) {
      match = false;
    }

    return match;
  });

  // Verificar si hay algún filtro activo
  const hasAnyFilter = searchPlaca || searchCliente || searchSeguro || 
                       searchProforma || filterEstado || filterFechaInicio || filterFechaFin;
  
  if (hasAnyFilter) {
    // Solo guardar filtros si hay alguno activo
    appState.filteredVehicles = filteredVehicles;
    appState.filteredProformas = filteredProformas;
    appState.filteredGastos = filteredGastos;
  } else {
    // Si no hay filtros, limpiar arrays filtrados
    appState.filteredVehicles = null;
    appState.filteredProformas = null;
    appState.filteredGastos = null;
  }

  // Re-renderizar la vista actual con datos filtrados
  const mainContent = document.getElementById("mainContent");
  if (!mainContent) return;

  switch (appState.currentView) {
    case "vehicles":
      mainContent.innerHTML = renderVehicles();
      attachSearchListeners();
      break;
    case "proformas":
      mainContent.innerHTML = renderProformas();
      attachSearchListeners();
      break;
    case "ordenes":
      mainContent.innerHTML = renderOrdenes();
      attachSearchListeners();
      break;
    case "gastos":
      mainContent.innerHTML = renderGastos();
      attachSearchListeners();
      break;
    case "facturas":
      mainContent.innerHTML = renderFacturas();
      attachSearchListeners();
      break;
    case "kanban":
      mainContent.innerHTML = renderKanban();
      attachSearchListeners();
      break;
    case "informes":
      mainContent.innerHTML = renderInformes();
      attachSearchListeners();
      break;
    case "analisisComercial":
      mainContent.innerHTML = renderAnalisisComercialView();
      attachSearchListeners();
      break;
    case "diagnostico":
      mainContent.innerHTML = renderDiagnosticoView();
      attachSearchListeners();
      break;
    case "acceso":
      mainContent.innerHTML = renderControlAcceso();
      attachSearchListeners();
      break;
  }
}

function navigateTo(view) {
    appState.currentView = view;
    appState.selectedVehicle = null;
    appState.selectedProforma = null;
    updateNavigation();
    render();
}

function updateNavigation() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
        if (btn.dataset.view === appState.currentView) {
      btn.classList.add("active");
        }
    });
}

function viewVehicleDetail(vehicleId) {
  appState.selectedVehicle = appState.data.vehicles.find(
    (v) => v.id === vehicleId,
  );
  appState.currentView = "vehicleDetail";
    render();
}

function openModal(type) {
  const modalOverlay = document.getElementById("modalOverlay");
  const modalContent = document.getElementById("modalContent");
    
  switch (type) {
    case "newVehicle":
            modalContent.innerHTML = renderNewVehicleModal();
            break;
    case "newProforma":
            modalContent.innerHTML = renderProformaModal();
      modalContent.classList.add("large");
            break;
    case "ordenTrabajo":
            modalContent.innerHTML = renderOrdenTrabajoModal();
      modalContent.classList.add("large");
            calculateProformaTotal();
            break;
    case "newGasto":
            modalContent.innerHTML = renderGastoModal();
            break;
    }
    
  modalOverlay.classList.add("active");
}

function closeModal() {
  const modalOverlay = document.getElementById("modalOverlay");
  const modalContent = document.getElementById("modalContent");
  modalOverlay.classList.remove("active");
  modalContent.classList.remove("large");
}

function openProformaModal(vehicleId) {
  appState.selectedVehicle = appState.data.vehicles.find(
    (v) => v.id === vehicleId,
  );
  openModal("newProforma");
}

function openGastoModal(vehicleId) {
  appState.selectedVehicle = appState.data.vehicles.find(
    (v) => v.id === vehicleId,
  );
  openModal("newGasto");
}

function openOrdenTrabajoModal(proformaId) {
  appState.selectedProforma = appState.data.proformas.find(
    (p) => p.id === proformaId,
  );
  uploadedArchivos = []; // Resetear archivos al abrir modal
  openModal("ordenTrabajo");
}

// ============================================
// FUNCIONES DE FORMULARIOS
// ============================================
function toggleSeguroFields() {
  const checkbox = document.getElementById("v_tiene_seguro");
  const fields = document.getElementById("seguroFields");
  fields.style.display = checkbox.checked ? "block" : "none";
}

function toggleGastoFields() {
  const tipo = document.getElementById("g_tipo").value;
  const proveedorField = document.getElementById("proveedorField");
  const trabajadorField = document.getElementById("trabajadorField");

  if (tipo === "mano_obra") {
    proveedorField.style.display = "none";
    trabajadorField.style.display = "block";
    } else {
    proveedorField.style.display = "block";
    trabajadorField.style.display = "none";
    }
}

function handleSearch(value) {
    appState.searchTerm = value;
    render();
}

function filterBySucursal(sucursal) {
    appState.selectedSucursal = sucursal;
  document.getElementById("sucursalFilter").value = sucursal;
    render();
}

// ============================================
// FUNCIONES DE PROFORMA
// ============================================
let proformaItemCounter = 1;

function addProformaItem() {
    proformaItemCounter++;
  const container = document.getElementById("proformaItems");
  const newItem = document.createElement("div");
  newItem.className = "proforma-item";
    newItem.dataset.id = proformaItemCounter;
    newItem.innerHTML = `
        <input type="text" class="form-input proforma-item-desc" placeholder="Descripción de la pieza o servicio">
        <input type="number" class="form-input proforma-item-qty" placeholder="Cant." value="1" min="1" onchange="updateProformaSubtotal(this)">
        <input type="number" class="form-input proforma-item-price" placeholder="Precio" value="0" min="0" onchange="updateProformaSubtotal(this)">
        <div class="proforma-item-subtotal">$0.00</div>
        <button class="btn-icon" onclick="removeProformaItem(this)">${icons.trash}</button>
    `;
    container.appendChild(newItem);
}

function removeProformaItem(btn) {
  const items = document.querySelectorAll(".proforma-item");
    if (items.length > 1) {
    btn.closest(".proforma-item").remove();
        calculateProformaTotal();
    }
}

function updateProformaSubtotal(input) {
  const item = input.closest(".proforma-item");
  const qty = parseFloat(item.querySelector(".proforma-item-qty").value) || 0;
  const price =
    parseFloat(item.querySelector(".proforma-item-price").value) || 0;
    const subtotal = qty * price;
  item.querySelector(".proforma-item-subtotal").textContent =
    formatCurrency(subtotal);
    calculateProformaTotal();
}

function calculateProformaTotal() {
    let total = 0;
  document.querySelectorAll(".proforma-item").forEach((item) => {
    const qty = parseFloat(item.querySelector(".proforma-item-qty").value) || 0;
    const price =
      parseFloat(item.querySelector(".proforma-item-price").value) || 0;
        total += qty * price;
    });
  document.getElementById("proformaTotal").textContent = formatCurrency(total);
}

function getProformaItems() {
    const items = [];
  document.querySelectorAll(".proforma-item").forEach((item, index) => {
    const desc = item.querySelector(".proforma-item-desc").value;
    const qty = parseFloat(item.querySelector(".proforma-item-qty").value) || 0;
    const price =
      parseFloat(item.querySelector(".proforma-item-price").value) || 0;
        if (desc && qty > 0) {
            items.push({
                id: index + 1,
                descripcion: desc,
                cantidad: qty,
                precioUnitario: price,
        subtotal: qty * price,
            });
        }
    });
    return items;
}

// ============================================
// FUNCIONES DE GUARDADO
// ============================================
function saveVehicle() {
  const placa = document.getElementById("v_placa").value.toUpperCase();
  const clienteNombre = document.getElementById("v_cliente_nombre").value;

    if (!placa || !clienteNombre) {
    alert("Por favor complete los campos obligatorios");
        return;
    }

  // Obtener partes afectadas
  const partesAfectadas = Array.from(
    document.querySelectorAll(
      '#partesAfectadas input[type="checkbox"]:checked',
    ),
  ).map((cb) => cb.value);

  // Obtener bitácora
  const bitacora = Array.from(
    document.querySelectorAll('input[name="bitacora"]:checked'),
  ).map((cb) => cb.id.replace("v_bitacora_", ""));

    const newVehicle = {
        id: generateId(appState.data.vehicles),
        placa: placa,
    marca: document.getElementById("v_marca").value,
    modelo: document.getElementById("v_modelo").value,
    anio: document.getElementById("v_anio").value,
    color: document.getElementById("v_color").value,
    estado: VEHICULO_ESTADOS.RECEPCION,
    sucursal: document.getElementById("v_sucursal").value,
    fechaIngreso: new Date().toISOString().split("T")[0],
        cliente: {
            nombre: clienteNombre,
      cedula: document.getElementById("v_cliente_cedula").value,
      telefono: document.getElementById("v_cliente_telefono").value,
      email: document.getElementById("v_cliente_email").value,
    },
    tieneSeguro: document.getElementById("v_tiene_seguro").checked,
    seguro: document.getElementById("v_tiene_seguro").checked
      ? {
          nombre: document.getElementById("v_seguro_nombre").value,
          poliza: document.getElementById("v_seguro_poliza").value,
          broker: document.getElementById("v_seguro_broker").value,
          contacto: document.getElementById("v_seguro_contacto").value,
          telefonoSeguro: document.getElementById("v_seguro_telefono").value,
        }
      : null,
    descripcionDanios: document.getElementById("v_descripcion").value,
    partesAfectadas: partesAfectadas,
    bitacora: bitacora,
    bitacoraDetalle: document.getElementById("v_bitacora_detalle").value,
    fotos: uploadedFotos.map((f) => f.file),
    videos: uploadedVideos.map((v) => v.file),
    archivosSeguro: [],
    };

    appState.data.vehicles.push(newVehicle);
  
  // El vehículo se crea en estado RECEPCION
  // El usuario creará la proforma manualmente cuando lo necesite
  
  uploadedFotos = [];
  uploadedVideos = [];
  saveData();
    closeModal();
    render();
}

function saveProforma() {
    const items = getProformaItems();
    if (items.length === 0) {
    alert("Agregue al menos un item a la proforma");
        return;
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const vehicle = appState.selectedVehicle;

  const usuarioActual = appState.usuarioLogueado;
    const newProforma = {
        id: generateId(appState.data.proformas),
        vehiculoId: vehicle.id,
        placa: vehicle.placa,
    numero: `PRO-${new Date().getFullYear()}-${String(appState.data.proformas.length + 1).padStart(3, "0")}`,
    fecha: new Date().toISOString().split("T")[0],
    version: "original",
    estado: PROFORMA_ESTADOS.PENDIENTE,
        items: items,
        total: total,
    observaciones: document.getElementById("proformaObservaciones").value,
    creadoPor: usuarioActual ? { nombre: usuarioActual.nombre, email: usuarioActual.email } : { nombre: "Sistema", email: "" },
    fechaCreacion: new Date().toISOString().split("T")[0],
    };

    appState.data.proformas.push(newProforma);
    closeModal();
    render();
}

function saveOrdenTrabajo() {
    const items = getProformaItems();
    if (items.length === 0) {
    alert("La orden de trabajo debe tener al menos un item");
        return;
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const originalProforma = appState.selectedProforma;

  const usuarioActual = appState.usuarioLogueado;
    const newOrden = {
        id: generateId(appState.data.proformas),
        vehiculoId: originalProforma.vehiculoId,
        placa: originalProforma.placa,
        numero: `${originalProforma.numero}-A`,
    fecha: new Date().toISOString().split("T")[0],
    version: "ajustada",
    estado: "Aprobada - Orden de trabajo",
        items: items,
        total: total,
    observaciones: document.getElementById("proformaObservaciones").value,
    proformaOriginalId: originalProforma.id,
    creadoPor: usuarioActual ? { nombre: usuarioActual.nombre, email: usuarioActual.email } : { nombre: "Sistema", email: "" },
    fechaCreacion: new Date().toISOString().split("T")[0],
    };

    // Actualizar proforma original
  const originalIndex = appState.data.proformas.findIndex(
    (p) => p.id === originalProforma.id,
  );
  appState.data.proformas[originalIndex].estado = "Procesada por seguro";

  // Actualizar estado del vehículo y agregar archivos
  const vehicleIndex = appState.data.vehicles.findIndex(
    (v) => v.id === originalProforma.vehiculoId,
  );
  appState.data.vehicles[vehicleIndex].estado = "En reparación";
  appState.data.vehicles[vehicleIndex].archivosSeguro = uploadedArchivos.map(
    (archivo) => ({
      nombre: archivo.nombre,
      categoria: archivo.categoria,
      fecha_carga: new Date().toISOString().split("T")[0],
    }),
  );

    appState.data.proformas.push(newOrden);
    closeModal();
    render();
}

// ============================================
// FUNCIONES PARA CAMBIAR ESTADOS
// ============================================
function changeEstadoProforma(proformaId, nuevoEstado) {
  const proformaIndex = appState.data.proformas.findIndex(p => p.id === proformaId);
  if (proformaIndex !== -1) {
    appState.data.proformas[proformaIndex].estado = nuevoEstado;
    render();
  }
}

// Las órdenes de trabajo no tienen estados, solo existencia
// Esta función se mantiene por compatibilidad pero no hace nada
function changeEstadoOrden(ordenId, nuevoEstado) {
  // Las órdenes de trabajo no tienen estados
  // El estado del vehículo se maneja directamente
}

function changeEstadoVehiculo(vehiculoId, nuevoEstado) {
  const vehicleIndex = appState.data.vehicles.findIndex(v => v.id === vehiculoId);
  if (vehicleIndex !== -1) {
    appState.data.vehicles[vehicleIndex].estado = nuevoEstado;
    render();
  }
}

function saveGasto() {
  const concepto = document.getElementById("g_concepto").value;
  const monto = parseFloat(document.getElementById("g_monto").value);
    
    if (!concepto || !monto) {
    alert("Complete todos los campos");
        return;
    }

    const vehicle = appState.selectedVehicle;
  const tipo = document.getElementById("g_tipo").value;

    const newGasto = {
        id: generateId(appState.data.gastos),
        vehiculoId: vehicle.id,
        placa: vehicle.placa,
    fecha: new Date().toISOString().split("T")[0],
        concepto: concepto,
        monto: monto,
        tipo: tipo,
    ordenCompra:
      document.getElementById("g_orden").value ||
      `OC-${String(appState.data.gastos.length + 1).padStart(3, "0")}`,
    proveedor:
      tipo !== "mano_obra" ? document.getElementById("g_proveedor").value : "",
    trabajador:
      tipo === "mano_obra" ? document.getElementById("g_trabajador").value : "",
    };

    appState.data.gastos.push(newGasto);
    closeModal();
    render();
}

// ============================================
// RENDERIZADO PRINCIPAL
// ============================================
function render() {
  // Check if user is logged in
  if (!appState.isLoggedIn) {
    const mainContent = document.getElementById("mainContent");
    if (mainContent) {
      mainContent.innerHTML = renderLogin();
    }

    const header = document.getElementById("header");
    const sidebar = document.getElementById("sidebar");

    if (header) header.style.display = "none";
    if (sidebar) sidebar.style.display = "none";

    // Agregar event listener al formulario de login después de renderizar
    setTimeout(() => {
      const loginForm = document.getElementById("loginForm");
      console.log("Buscando formulario...", loginForm);

      if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
        console.log("Event listener agregado al formulario");
      } else {
        console.error("No se encontró el formulario de login");
      }
    }, 50);
    return;
  }

  // Show header and sidebar when logged in
  const header = document.getElementById("header");
  const sidebar = document.getElementById("sidebar");

  if (header) header.style.display = "flex";
  if (sidebar) sidebar.style.display = "flex";

  // Update sucursal filter based on user permissions
  const sucursalFilter = document.getElementById("sucursalFilter");
  const user = appState.usuarioLogueado;

  if (sucursalFilter && user && user.rol === "asesor") {
    // Para asesores, mostrar solo sus sucursales asignadas
    sucursalFilter.innerHTML = "";
    user.sucursales.forEach((sucursal) => {
      const option = document.createElement("option");
      option.value = sucursal;
      option.textContent = sucursal;
      sucursalFilter.appendChild(option);
    });

    // Si la sucursal seleccionada no está disponible, seleccionar la primera
    if (!user.sucursales.includes(appState.selectedSucursal)) {
      appState.selectedSucursal = user.sucursales[0];
    }
  } else if (sucursalFilter) {
    // Para administrador, mostrar todas las sucursales
    sucursalFilter.innerHTML = `
      <option value="Todas">Todas las sucursales</option>
      <option value="Quito Norte">Quito Norte</option>
      <option value="Quito Sur">Quito Sur</option>
      <option value="Guayaquil">Guayaquil</option>
    `;
  }

  if (sucursalFilter) {
    sucursalFilter.value = appState.selectedSucursal;
  }

  // Update header user info
  const headerUserInfo = document.getElementById("headerUserInfo");
  if (headerUserInfo && appState.usuarioLogueado) {
    headerUserInfo.innerHTML = `
      <div class="user-info">
        <div class="user-name">${appState.usuarioLogueado.nombre}</div>
        <div class="user-role">${appState.usuarioLogueado.rol === "administrador" ? "Administrador" : "Asesor"}</div>
      </div>
      <button class="btn-logout" onclick="logout()">Cerrar Sesión</button>
    `;
  }

  const mainContent = document.getElementById("mainContent");
  if (!mainContent) return;

  switch (appState.currentView) {
    case "dashboard":
            mainContent.innerHTML = renderDashboard();
            break;
    case "vehicles":
            mainContent.innerHTML = renderVehicles();
            break;
    case "vehicleDetail":
            mainContent.innerHTML = renderVehicleDetail();
            break;
    case "proformas":
            mainContent.innerHTML = renderProformas();
            break;
    case "ordenes":
            mainContent.innerHTML = renderOrdenes();
            break;
    case "gastos":
            mainContent.innerHTML = renderGastos();
            break;
    case "facturas":
            mainContent.innerHTML = renderFacturas();
            break;
    case "kanban":
      mainContent.innerHTML = renderKanban();
      break;
    case "informes":
      mainContent.innerHTML = renderInformes();
      break;
    case "analisis":
      mainContent.innerHTML = renderAnalisisComercialView();
      break;
    case "diagnostico":
      mainContent.innerHTML = renderDiagnosticoView();
      break;
    case "acceso":
      mainContent.innerHTML = renderControlAcceso();
      break;
  }

  // Agregar event listeners para la búsqueda después de renderizar
  setTimeout(() => {
    attachSearchListeners();
    updateNotificationBadge();
  }, 100);
}

// ============================================
// NOTIFICACIONES Y BADGE
// ============================================
function updateNotificationBadge() {
  const notificationBadge = document.getElementById("notificationBadge");
  if (!notificationBadge) return;

  // Contar proformas pendientes de aprobación
  const pendingProformas = appState.data.proformas.filter(
    (p) => p.estado === "Esperando aprobación",
  ).length;

  // Contar órdenes de compra sin procesar
  const pendingOrdenes = appState.data.gastos.filter(
    (g) => !g.procesada,
  ).length;

  // Total de notificaciones
  const totalNotifications = pendingProformas + pendingOrdenes;

  if (totalNotifications > 0) {
    notificationBadge.textContent = totalNotifications;
    notificationBadge.style.display = "flex";
  } else {
    notificationBadge.style.display = "none";
  }
}

// ============================================
// CONTROL DE ACCESO A VISTAS
// ============================================
function updateMenuAccess() {
  const user = appState.usuarioLogueado;
  if (!user) return;

  // Vistas permitidas para asesor
  const asesorViews = [
    "dashboard",
    "vehicles",
    "proformas",
    "ordenes",
    "gastos",
  ];

  // Vistas solo para admin
  const adminOnlyViews = [
    "facturas",
    "kanban",
    "informes",
    "analisis",
    "diagnostico",
    "acceso",
  ];

  // Si es asesor, forzar su sucursal
  if (user.rol === "asesor" && user.sucursales.length > 0) {
    appState.selectedSucursal = user.sucursales[0];
    const sucursalFilter = document.getElementById("sucursalFilter");
    if (sucursalFilter) {
      sucursalFilter.value = appState.selectedSucursal;
      sucursalFilter.disabled = true; // Deshabilitar cambio de sucursal
    }
  }

  // Mostrar/ocultar botones según rol
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const view = btn.dataset.view;

    if (user.rol === "asesor") {
      // Si es asesor, mostrar solo vistas permitidas
      if (asesorViews.includes(view)) {
        btn.style.display = "flex";
      } else {
        btn.style.display = "none";
      }
    } else if (user.rol === "administrador") {
      // Si es admin, mostrar todas
      btn.style.display = "flex";
    }
  });
}

// ============================================
// FUNCIONES DRAG & DROP PARA KANBAN
// ============================================
function dragVehicle(event, vehicleId) {
  event.dataTransfer.setData("vehicleId", vehicleId);
}

function allowDrop(event) {
  event.preventDefault();
}

function dropVehicle(event) {
  event.preventDefault();
  const vehicleId = parseInt(event.dataTransfer.getData("vehicleId"));
  const etapaId = event.currentTarget.closest(".kanban-column").dataset.etapa;

  const etapa = etapasProceso.find((e) => e.id === etapaId);
  if (!etapa) return;

  // Mapear etapa a estado del vehículo
  const estadoMap = {
    recepcion: VEHICULO_ESTADOS.RECEPCION,
    en_proforma: VEHICULO_ESTADOS.EN_PROFORMA,
    esperando_seguro: VEHICULO_ESTADOS.ESPERANDO_SEGURO,
    orden_generada: VEHICULO_ESTADOS.ORDEN_GENERADA,
    en_reparacion: VEHICULO_ESTADOS.EN_REPARACION,
    control_calidad: VEHICULO_ESTADOS.CONTROL_CALIDAD,
    listo_entrega: VEHICULO_ESTADOS.LISTO_ENTREGA,
    facturado: VEHICULO_ESTADOS.FACTURADO,
    entregado: VEHICULO_ESTADOS.ENTREGADO,
    negado: VEHICULO_ESTADOS.NEGADO,
  };

  const vehicleIndex = appState.data.vehicles.findIndex(
    (v) => v.id === vehicleId,
  );
  if (vehicleIndex !== -1) {
    appState.data.vehicles[vehicleIndex].estado = estadoMap[etapaId] || VEHICULO_ESTADOS.RECEPCION;
    saveData();
    render();
  }
}

// ============================================
// FUNCIONES DE CARGA DE ARCHIVOS (PUNTOS 3, 5)
// ============================================
let uploadedFotos = [];
let uploadedVideos = [];
let uploadedArchivos = [];

function handleFotoUpload(input, tipo) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
      const fotoItem = document
        .querySelector(`#foto${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`)
        .closest(".foto-upload-item");
      fotoItem.innerHTML = `
                <img src="${e.target.result}" alt="${tipo}">
                <span class="foto-label">${tipo}</span>
            `;
      uploadedFotos.push({ tipo, file: file.name, data: e.target.result });
    };
    reader.readAsDataURL(file);
  }
}

function handleFotosMultiples(input) {
  if (input.files) {
    const files = Array.from(input.files).slice(0, 15 - uploadedFotos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = function (e) {
        uploadedFotos.push({
          tipo: "adicional",
          file: file.name,
          data: e.target.result,
        });
      };
      reader.readAsDataURL(file);
    });
    alert(`Se agregaron ${files.length} fotos adicionales`);
  }
}

function handleVideoUpload(input, numero) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
      const videoItem = input.closest(".video-upload-item");
      videoItem.innerHTML = `
                <video controls><source src="${e.target.result}" type="${file.type}"></video>
                <span style="margin-top: 8px;">Video ${numero}</span>
            `;
      uploadedVideos.push({ numero, file: file.name, data: e.target.result });
    };
    reader.readAsDataURL(file);
  }
}

function handleArchivosOrdenTrabajo(input) {
  if (input.files) {
    const categoria =
      document.getElementById("archivoCategoria")?.value || "otro";
    const files = Array.from(input.files).slice(0, 7 - uploadedArchivos.length);
    uploadedArchivos = uploadedArchivos.concat(
      files.map((file) => ({
        nombre: file.name,
        tamaño: (file.size / 1024 / 1024).toFixed(2) + " MB",
        tipo: file.type,
        categoria: categoria,
      })),
    );
    renderArchivosList();
    if (uploadedArchivos.length === 7) {
      alert("Máximo de 7 archivos alcanzado");
    }
  }
}

function renderArchivosList() {
  const container = document.getElementById("archivosList");
  if (!container) return;

  container.innerHTML = uploadedArchivos
    .map(
      (archivo, index) => `
        <div class="file-item">
            <div class="file-item-info">
                ${icons.file}
                <div>
                    <div class="file-item-name">${archivo.nombre}</div>
                    <div class="file-item-size">${archivo.tamaño} • ${archivo.categoria || "Sin categoría"}</div>
                </div>
            </div>
            <button class="btn-icon" onclick="removeArchivo(${index})">${icons.trash}</button>
        </div>
    `,
    )
    .join("");
}

function removeArchivo(index) {
  uploadedArchivos.splice(index, 1);
  renderArchivosList();
}

// ============================================
// FUNCIONES DE DESCARGA DE INFORMES
// ============================================
function downloadInformeExcel(sucursal) {
  const informe = generateInformeSucursal(
    sucursal,
    new Date().getMonth() + 1,
    new Date().getFullYear(),
  );
  const data = [
    ["INFORME DE VENTAS - " + sucursal],
    ["Mes:", `${informe.mes}/${informe.anio}`],
    ["Fecha de generación:", informe.fecha_generacion],
    [""],
    ["VEHÍCULOS REPARADOS Y FACTURADOS"],
    [
      "Placa",
      "Color",
      "Cliente",
      "Seguro/Bróker",
      "M.O. Vendida",
      "Repuestos",
      "TFT",
      "Utilidad",
    ],
  ];

  informe.vehiculos.forEach((v) => {
    data.push([
      v.placa,
      v.color,
      v.cliente,
      v.broker,
      v.mano_obra_vendida,
      v.repuestos_vendidos,
      v.tft_vendido,
      v.utilidad,
    ]);
  });

  data.push([""]);
  data.push(["TOTALES", "", "", ""]);
  data.push(["Vehículos reparados:", informe.totales.vehiculos_reparados]);
  data.push(["Vehículos en proceso:", informe.totales.vehiculos_en_proceso]);
  data.push([
    "Ingresos totales:",
    formatCurrency(informe.totales.ingresos_total),
  ]);
  data.push(["Gastos totales:", formatCurrency(informe.totales.gastos_total)]);
  data.push(["Utilidad neta:", formatCurrency(informe.totales.utilidad_total)]);

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws["!cols"] = [
    { wch: 12 },
    { wch: 12 },
    { wch: 20 },
    { wch: 20 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
  ];
  XLSX.utils.book_append_sheet(wb, ws, sucursal);
  XLSX.writeFile(wb, `Informe_${sucursal}_${informe.mes}_${informe.anio}.xlsx`);
}

function downloadInformesExcel() {
  const sucursales = ["Quito Norte", "Quito Sur", "Guayaquil"];
  const wb = XLSX.utils.book_new();

  sucursales.forEach((sucursal) => {
    const informe = generateInformeSucursal(
      sucursal,
      new Date().getMonth() + 1,
      new Date().getFullYear(),
    );
    const data = [
      ["INFORME DE VENTAS - " + sucursal],
      ["Mes:", `${informe.mes}/${informe.anio}`],
      ["Fecha de generación:", informe.fecha_generacion],
      [""],
      ["VEHÍCULOS REPARADOS Y FACTURADOS"],
      [
        "Placa",
        "Color",
        "Cliente",
        "Seguro/Bróker",
        "M.O. Vendida",
        "Repuestos",
        "TFT",
        "Utilidad",
      ],
    ];

    informe.vehiculos.forEach((v) => {
      data.push([
        v.placa,
        v.color,
        v.cliente,
        v.broker,
        v.mano_obra_vendida,
        v.repuestos_vendidos,
        v.tft_vendido,
        v.utilidad,
      ]);
    });

    data.push([""]);
    data.push(["TOTALES"]);
    data.push(["Vehículos reparados:", informe.totales.vehiculos_reparados]);
    data.push(["Ingresos totales:", informe.totales.ingresos_total]);
    data.push(["Gastos totales:", informe.totales.gastos_total]);
    data.push(["Utilidad neta:", informe.totales.utilidad_total]);

    const ws = XLSX.utils.aoa_to_sheet(data);
    ws["!cols"] = [
      { wch: 12 },
      { wch: 12 },
      { wch: 20 },
      { wch: 20 },
      { wch: 15 },
      { wch: 15 },
      { wch: 15 },
      { wch: 15 },
    ];
    XLSX.utils.book_append_sheet(wb, ws, sucursal);
  });

  XLSX.writeFile(
    wb,
    `Informes_Consolidados_${new Date().getMonth() + 1}_${new Date().getFullYear()}.xlsx`,
  );
}

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  // Initial render (will show login screen)
  render();

    // Event listeners para navegación
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
            navigateTo(btn.dataset.view);
        });
    });

    // Event listener para filtro de sucursal
  document.getElementById("sucursalFilter").addEventListener("change", (e) => {
        appState.selectedSucursal = e.target.value;
        render();
    });

    // Cerrar modal al hacer clic fuera
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") {
            closeModal();
        }
    });
});
