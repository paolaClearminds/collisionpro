/* ============================================
   COLLISION PRO - Sistema de Gestión
   JavaScript Principal
   ============================================ */

// ============================================
// DATOS INICIALES
// ============================================
const initialData = {
    vehicles: [
        {
            id: 1,
            placa: 'PBX-1234',
            marca: 'Toyota',
            modelo: 'Corolla',
            anio: 2022,
            color: 'Blanco',
            estado: 'En reparación',
            sucursal: 'Quito Norte',
            fechaIngreso: '2024-01-15',
            cliente: { nombre: 'Juan Pérez', cedula: '1712345678', telefono: '0991234567', email: 'juan@email.com' },
            seguro: { nombre: 'Seguros Equinoccial', poliza: 'POL-2024-001', contacto: 'María García', telefonoSeguro: '022345678' },
            tieneSeguro: true,
            descripcionDanios: 'Golpe frontal lado izquierdo, parachoque y guardafango afectados',
            fotos: ['foto1.jpg', 'foto2.jpg'],
            videos: ['video1.mp4']
        },
        {
            id: 2,
            placa: 'GYE-5678',
            marca: 'Chevrolet',
            modelo: 'Sail',
            anio: 2021,
            color: 'Gris',
            estado: 'Esperando aprobación',
            sucursal: 'Guayaquil',
            fechaIngreso: '2024-01-18',
            cliente: { nombre: 'Ana Rodríguez', cedula: '0912345678', telefono: '0987654321', email: 'ana@email.com' },
            seguro: null,
            tieneSeguro: false,
            descripcionDanios: 'Puerta lateral derecha abollada',
            fotos: ['foto3.jpg'],
            videos: []
        },
        {
            id: 3,
            placa: 'PCH-9012',
            marca: 'Kia',
            modelo: 'Rio',
            anio: 2023,
            color: 'Rojo',
            estado: 'Finalizado',
            sucursal: 'Quito Sur',
            fechaIngreso: '2024-01-10',
            cliente: { nombre: 'Carlos Mendoza', cedula: '1798765432', telefono: '0976543210', email: 'carlos@email.com' },
            seguro: { nombre: 'AIG Metropolitana', poliza: 'POL-2024-002', contacto: 'Pedro López', telefonoSeguro: '023456789' },
            tieneSeguro: true,
            descripcionDanios: 'Colisión trasera, bumper y luces afectadas',
            fotos: ['foto4.jpg', 'foto5.jpg'],
            videos: ['video2.mp4']
        }
    ],
    proformas: [
        {
            id: 1,
            vehiculoId: 1,
            placa: 'PBX-1234',
            numero: 'PRO-2024-001',
            fecha: '2024-01-16',
            version: 'original',
            estado: 'Enviada al seguro',
            items: [
                { id: 1, descripcion: 'Parachoque delantero', cantidad: 1, precioUnitario: 450, subtotal: 450 },
                { id: 2, descripcion: 'Guardafango izquierdo', cantidad: 1, precioUnitario: 280, subtotal: 280 },
                { id: 3, descripcion: 'Mano de obra enderezada', cantidad: 8, precioUnitario: 25, subtotal: 200 },
                { id: 4, descripcion: 'Pintura completa frontal', cantidad: 1, precioUnitario: 350, subtotal: 350 }
            ],
            total: 1280,
            observaciones: 'Daños por colisión frontal'
        },
        {
            id: 2,
            vehiculoId: 1,
            placa: 'PBX-1234',
            numero: 'PRO-2024-001-A',
            fecha: '2024-01-18',
            version: 'ajustada',
            estado: 'Aprobada - Orden de trabajo',
            items: [
                { id: 1, descripcion: 'Parachoque delantero', cantidad: 1, precioUnitario: 400, subtotal: 400 },
                { id: 2, descripcion: 'Guardafango izquierdo', cantidad: 1, precioUnitario: 250, subtotal: 250 },
                { id: 3, descripcion: 'Mano de obra enderezada', cantidad: 6, precioUnitario: 25, subtotal: 150 },
                { id: 4, descripcion: 'Pintura completa frontal', cantidad: 1, precioUnitario: 300, subtotal: 300 }
            ],
            total: 1100,
            observaciones: 'Ajustes realizados por el seguro',
            proformaOriginalId: 1
        },
        {
            id: 3,
            vehiculoId: 3,
            placa: 'PCH-9012',
            numero: 'PRO-2024-002',
            fecha: '2024-01-11',
            version: 'original',
            estado: 'Procesada por seguro',
            items: [
                { id: 1, descripcion: 'Bumper trasero', cantidad: 1, precioUnitario: 380, subtotal: 380 },
                { id: 2, descripcion: 'Luces traseras (par)', cantidad: 1, precioUnitario: 220, subtotal: 220 },
                { id: 3, descripcion: 'Mano de obra', cantidad: 5, precioUnitario: 25, subtotal: 125 }
            ],
            total: 725,
            observaciones: 'Reparación por colisión trasera'
        },
        {
            id: 4,
            vehiculoId: 3,
            placa: 'PCH-9012',
            numero: 'PRO-2024-002-A',
            fecha: '2024-01-12',
            version: 'ajustada',
            estado: 'Aprobada - Orden de trabajo',
            items: [
                { id: 1, descripcion: 'Bumper trasero', cantidad: 1, precioUnitario: 350, subtotal: 350 },
                { id: 2, descripcion: 'Luces traseras (par)', cantidad: 1, precioUnitario: 200, subtotal: 200 },
                { id: 3, descripcion: 'Mano de obra', cantidad: 4, precioUnitario: 25, subtotal: 100 }
            ],
            total: 650,
            observaciones: 'Aprobado por seguro',
            proformaOriginalId: 3
        }
    ],
    gastos: [
        { id: 1, vehiculoId: 1, placa: 'PBX-1234', fecha: '2024-01-19', concepto: 'Pintura automotriz blanca', monto: 85, tipo: 'material', ordenCompra: 'OC-001', proveedor: 'Pinturas Express', trabajador: '' },
        { id: 2, vehiculoId: 1, placa: 'PBX-1234', fecha: '2024-01-19', concepto: 'Pago trabajador - enderezada', monto: 120, tipo: 'mano_obra', ordenCompra: 'OC-002', proveedor: '', trabajador: 'Carlos Mendoza' },
        { id: 3, vehiculoId: 1, placa: 'PBX-1234', fecha: '2024-01-20', concepto: 'Parachoque genérico', monto: 180, tipo: 'repuesto', ordenCompra: 'OC-003', proveedor: 'Repuestos del Valle', trabajador: '' },
        { id: 4, vehiculoId: 3, placa: 'PCH-9012', fecha: '2024-01-13', concepto: 'Bumper trasero genérico', monto: 150, tipo: 'repuesto', ordenCompra: 'OC-004', proveedor: 'AutoRepuestos Quito', trabajador: '' },
        { id: 5, vehiculoId: 3, placa: 'PCH-9012', fecha: '2024-01-14', concepto: 'Pago pintura', monto: 80, tipo: 'mano_obra', ordenCompra: 'OC-005', proveedor: '', trabajador: 'Miguel Torres' }
    ],
    facturas: []
};

// ============================================
// ESTADO DE LA APLICACIÓN
// ============================================
let appState = {
    data: JSON.parse(JSON.stringify(initialData)),
    currentView: 'dashboard',
    selectedSucursal: 'Todas',
    selectedVehicle: null,
    selectedProforma: null,
    searchTerm: ''
};

// ============================================
// ICONOS SVG
// ============================================
const icons = {
    car: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    building: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    alert: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    camera: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    video: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
    plus: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    eye: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    save: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',
    x: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrowLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    upload: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    fileText: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    package: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    receipt: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"/></svg>',
    trendingUp: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    trendingDown: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>'
};

// ============================================
// FUNCIONES UTILITARIAS
// ============================================
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-EC');
}

function generateId(array) {
    return Math.max(...array.map(item => item.id), 0) + 1;
}

function getStatusBadgeClass(estado) {
    const statusMap = {
        'En reparación': 'badge-warning',
        'Finalizado': 'badge-success',
        'Esperando aprobación': 'badge-info',
        'Ingresado': 'badge-default',
        'Pendiente': 'badge-default',
        'Enviada al seguro': 'badge-warning',
        'Procesada por seguro': 'badge-success',
        'Aprobada - Orden de trabajo': 'badge-success'
    };
    return statusMap[estado] || 'badge-default';
}

function getTipoBadgeClass(tipo) {
    const tipoMap = {
        'material': 'badge-purple',
        'mano_obra': 'badge-cyan',
        'repuesto': 'badge-orange'
    };
    return tipoMap[tipo] || 'badge-default';
}

function getTipoLabel(tipo) {
    const labels = {
        'material': 'Material',
        'mano_obra': 'Mano de Obra',
        'repuesto': 'Repuesto'
    };
    return labels[tipo] || tipo;
}

// ============================================
// CÁLCULOS
// ============================================
function getStats() {
    const vehicles = appState.selectedSucursal === 'Todas' 
        ? appState.data.vehicles 
        : appState.data.vehicles.filter(v => v.sucursal === appState.selectedSucursal);
    
    const totalVehiculos = vehicles.length;
    const enReparacion = vehicles.filter(v => v.estado === 'En reparación').length;
    const esperandoAprobacion = vehicles.filter(v => v.estado === 'Esperando aprobación').length;
    const finalizados = vehicles.filter(v => v.estado === 'Finalizado').length;

    let ingresoTotal = 0;
    let gastoTotal = 0;

    vehicles.forEach(v => {
        const proformasAprobadas = appState.data.proformas.filter(p => p.vehiculoId === v.id && p.version === 'ajustada');
        proformasAprobadas.forEach(p => ingresoTotal += p.total);
        
        const gastosVehiculo = appState.data.gastos.filter(g => g.vehiculoId === v.id);
        gastosVehiculo.forEach(g => gastoTotal += g.monto);
    });

    return { totalVehiculos, enReparacion, esperandoAprobacion, finalizados, ingresoTotal, gastoTotal };
}

function getBalanceByVehicle(vehiculoId) {
    const proformasAprobadas = appState.data.proformas.filter(p => 
        p.vehiculoId === vehiculoId && 
        (p.version === 'ajustada' || (p.version === 'original' && p.estado === 'Aprobada - Orden de trabajo'))
    );
    const ingresos = proformasAprobadas.reduce((sum, p) => sum + p.total, 0);
    
    const gastosVehiculo = appState.data.gastos.filter(g => g.vehiculoId === vehiculoId);
    const gastos = gastosVehiculo.reduce((sum, g) => sum + g.monto, 0);
    
    return { ingresos, gastos, balance: ingresos - gastos };
}

function getSucursalStats(sucursal) {
    const vehicles = appState.data.vehicles.filter(v => v.sucursal === sucursal);
    const enReparacion = vehicles.filter(v => v.estado === 'En reparación').length;
    return { total: vehicles.length, enReparacion };
}

// ============================================
// RENDERIZADO DE VISTAS
// ============================================
function renderDashboard() {
    const stats = getStats();
    const sucursales = ['Quito Norte', 'Quito Sur', 'Guayaquil'];
    const recentVehicles = [...appState.data.vehicles].reverse().slice(0, 5);

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Dashboard</h2>
                <span class="text-muted">${appState.selectedSucursal === 'Todas' ? 'Todas las sucursales' : appState.selectedSucursal}</span>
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
                ${sucursales.map(sucursal => {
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
                }).join('')}
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Últimos Vehículos Ingresados</h3>
                </div>
                <div class="card-body">
                    ${recentVehicles.map(vehicle => `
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
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderVehicles() {
    let vehicles = appState.selectedSucursal === 'Todas' 
        ? appState.data.vehicles 
        : appState.data.vehicles.filter(v => v.sucursal === appState.selectedSucursal);

    if (appState.searchTerm) {
        const term = appState.searchTerm.toLowerCase();
        vehicles = vehicles.filter(v => 
            v.placa.toLowerCase().includes(term) || 
            v.cliente.nombre.toLowerCase().includes(term)
        );
    }

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Vehículos</h2>
                <button class="btn btn-primary" onclick="openModal('newVehicle')">
                    ${icons.plus} Nuevo Vehículo
                </button>
            </div>

            <div class="search-bar">
                ${icons.search}
                <input type="text" placeholder="Buscar por placa o cliente..." value="${appState.searchTerm}" oninput="handleSearch(this.value)">
            </div>

            <div class="vehicles-grid">
                ${vehicles.map(vehicle => {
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
                                <span class="badge ${getStatusBadgeClass(vehicle.estado)}">${vehicle.estado}</span>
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
                                    <span class="${vehicle.tieneSeguro ? 'text-success' : ''}">${vehicle.tieneSeguro ? vehicle.seguro.nombre : 'Sin seguro'}</span>
                                </div>
                            </div>

                            ${balance.ingresos > 0 ? `
                                <div class="vehicle-balance">
                                    <div class="vehicle-balance-row">
                                        <span>Balance:</span>
                                        <span class="font-bold ${balance.balance >= 0 ? 'text-success' : 'text-danger'}">${formatCurrency(balance.balance)}</span>
                                    </div>
                                </div>
                            ` : ''}

                            <div class="vehicle-actions">
                                <button class="btn btn-secondary" onclick="viewVehicleDetail(${vehicle.id})">
                                    ${icons.eye} Ver detalle
                                </button>
                                <button class="btn btn-link" onclick="openProformaModal(${vehicle.id})">
                                    ${icons.fileText} Nueva Proforma
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderVehicleDetail() {
    const vehicle = appState.selectedVehicle;
    if (!vehicle) return '';

    const balance = getBalanceByVehicle(vehicle.id);
    const vehicleProformas = appState.data.proformas.filter(p => p.vehiculoId === vehicle.id);
    const vehicleGastos = appState.data.gastos.filter(g => g.vehiculoId === vehicle.id);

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
                            <span class="badge ${getStatusBadgeClass(vehicle.estado)} mt-4">${vehicle.estado}</span>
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
                        ${vehicle.tieneSeguro ? `
                            <div class="info-row"><span>Aseguradora:</span><span>${vehicle.seguro.nombre}</span></div>
                            <div class="info-row"><span>Póliza:</span><span>${vehicle.seguro.poliza}</span></div>
                            <div class="info-row"><span>Contacto:</span><span>${vehicle.seguro.contacto}</span></div>
                            <div class="info-row"><span>Teléfono:</span><span>${vehicle.seguro.telefonoSeguro}</span></div>
                        ` : '<p class="text-muted">Sin seguro - Cliente particular</p>'}
                    </div>
                </div>

                <div class="info-section mt-6">
                    <div class="info-section-title">${icons.alert} Descripción de Daños</div>
                    <p>${vehicle.descripcionDanios}</p>
                </div>

                <div class="info-section mt-6">
                    <div class="info-section-title">${icons.camera} Fotos y Videos</div>
                    <div style="display: flex; gap: 16px;">
                        <div class="vehicle-meta-item">${icons.camera} ${vehicle.fotos?.length || 0} fotos</div>
                        <div class="vehicle-meta-item">${icons.video} ${vehicle.videos?.length || 0} videos</div>
                    </div>
                </div>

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
                    ${vehicleProformas.length > 0 ? vehicleProformas.map(proforma => `
                        <div class="list-item">
                            <div class="list-item-text">
                                <h4>${proforma.numero} <span class="badge ${proforma.version === 'original' ? 'badge-info' : 'badge-success'}">${proforma.version === 'original' ? 'Original' : 'Orden de Trabajo'}</span></h4>
                                <p>${proforma.fecha} - ${proforma.estado}</p>
                            </div>
                            <div class="list-item-meta">
                                <span class="font-bold" style="font-size: 1.125rem;">${formatCurrency(proforma.total)}</span>
                                ${proforma.version === 'original' && proforma.estado !== 'Procesada por seguro' ? `
                                    <button class="btn btn-link" onclick="openOrdenTrabajoModal(${proforma.id})">Crear Orden de Trabajo</button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('') : '<div class="empty-state">No hay proformas registradas</div>'}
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
                    ${vehicleGastos.length > 0 ? vehicleGastos.map(gasto => `
                        <div class="list-item">
                            <div class="list-item-text">
                                <h4>${gasto.concepto} <span class="badge ${getTipoBadgeClass(gasto.tipo)}">${getTipoLabel(gasto.tipo)}</span></h4>
                                <p>${gasto.ordenCompra} - ${gasto.fecha} ${gasto.proveedor ? '- ' + gasto.proveedor : ''} ${gasto.trabajador ? '- ' + gasto.trabajador : ''}</p>
                            </div>
                            <span class="font-bold text-danger">${formatCurrency(gasto.monto)}</span>
                        </div>
                    `).join('') : '<div class="empty-state">No hay gastos registrados</div>'}
                </div>
            </div>
        </div>
    `;
}

function renderProformas() {
    const proformas = appState.data.proformas.filter(p => p.version === 'original');

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Proformas</h2>
            </div>

            <div class="card">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Placa</th>
                                <th>Fecha</th>
                                <th>Versión</th>
                                <th>Estado</th>
                                <th class="text-right">Total</th>
                                <th class="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${proformas.map(proforma => `
                                <tr>
                                    <td class="font-bold">${proforma.numero}</td>
                                    <td><span class="font-mono text-accent">${proforma.placa}</span></td>
                                    <td class="text-muted">${proforma.fecha}</td>
                                    <td><span class="badge badge-info">Original</span></td>
                                    <td><span class="badge ${getStatusBadgeClass(proforma.estado)}">${proforma.estado}</span></td>
                                    <td class="text-right font-bold">${formatCurrency(proforma.total)}</td>
                                    <td class="text-right">
                                        <button class="btn-icon" title="Ver">${icons.eye}</button>
                                        ${proforma.estado !== 'Procesada por seguro' ? `
                                            <button class="btn-icon" onclick="openOrdenTrabajoModal(${proforma.id})" title="Crear Orden de Trabajo">${icons.edit}</button>
                                        ` : ''}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderOrdenes() {
    const ordenes = appState.data.proformas.filter(p => p.version === 'ajustada');

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Órdenes de Trabajo</h2>
                <span class="text-muted">Proformas aprobadas por el seguro</span>
            </div>

            <div class="card">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Placa</th>
                                <th>Fecha</th>
                                <th>Proforma Original</th>
                                <th class="text-right">Total Original</th>
                                <th class="text-right">Total Aprobado</th>
                                <th class="text-right">Diferencia</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${ordenes.map(orden => {
                                const original = appState.data.proformas.find(p => p.id === orden.proformaOriginalId);
                                const diferencia = original ? orden.total - original.total : 0;
                                return `
                                    <tr>
                                        <td class="font-bold">${orden.numero}</td>
                                        <td><span class="font-mono text-accent">${orden.placa}</span></td>
                                        <td class="text-muted">${orden.fecha}</td>
                                        <td class="text-muted">${original?.numero || '-'}</td>
                                        <td class="text-right text-muted">${original ? formatCurrency(original.total) : '-'}</td>
                                        <td class="text-right font-bold text-success">${formatCurrency(orden.total)}</td>
                                        <td class="text-right font-bold ${diferencia < 0 ? 'text-danger' : 'text-muted'}">
                                            ${diferencia < 0 ? '-' + formatCurrency(Math.abs(diferencia)) : formatCurrency(0)}
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                    ${ordenes.length === 0 ? '<div class="empty-state">No hay órdenes de trabajo registradas</div>' : ''}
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
                            </tr>
                        </thead>
                        <tbody>
                            ${appState.data.gastos.map(gasto => `
                                <tr>
                                    <td class="font-bold">${gasto.ordenCompra}</td>
                                    <td><span class="font-mono text-accent">${gasto.placa}</span></td>
                                    <td>${gasto.concepto}</td>
                                    <td><span class="badge ${getTipoBadgeClass(gasto.tipo)}">${getTipoLabel(gasto.tipo)}</span></td>
                                    <td class="text-muted">${gasto.proveedor || gasto.trabajador || '-'}</td>
                                    <td class="text-muted">${gasto.fecha}</td>
                                    <td class="text-right font-bold text-danger">${formatCurrency(gasto.monto)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderBalance() {
    const stats = getStats();

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Balance por Vehículo</h2>
            </div>

            <div class="vehicles-grid">
                ${appState.data.vehicles.map(vehicle => {
                    const balance = getBalanceByVehicle(vehicle.id);
                    const margin = balance.ingresos > 0 ? ((balance.balance / balance.ingresos) * 100).toFixed(1) : 0;
                    return `
                        <div class="vehicle-card">
                            <div class="vehicle-header">
                                <div class="vehicle-info">
                                    <div class="vehicle-plate-icon">${vehicle.placa.slice(0, 3)}</div>
                                    <div class="vehicle-details">
                                        <h3>${vehicle.placa}</h3>
                                        <p>${vehicle.cliente.nombre}</p>
                                    </div>
                                </div>
                                <span class="badge ${getStatusBadgeClass(vehicle.estado)}">${vehicle.estado}</span>
                            </div>

                            <div class="balance-grid" style="margin-top: 0;">
                                <div class="balance-card income" style="padding: 12px;">
                                    <p style="font-size: 0.75rem;">Ingresos</p>
                                    <p style="font-size: 1.125rem;">${formatCurrency(balance.ingresos)}</p>
                                </div>
                                <div class="balance-card expense" style="padding: 12px;">
                                    <p style="font-size: 0.75rem;">Gastos</p>
                                    <p style="font-size: 1.125rem;">${formatCurrency(balance.gastos)}</p>
                                </div>
                                <div class="balance-card ${balance.balance >= 0 ? 'profit' : 'expense'}" style="padding: 12px;">
                                    <p style="font-size: 0.75rem;">Utilidad</p>
                                    <p style="font-size: 1.125rem;">${formatCurrency(balance.balance)}</p>
                                </div>
                            </div>

                            ${balance.ingresos > 0 ? `
                                <div class="progress-bar">
                                    <div class="progress-bar-fill ${balance.balance >= 0 ? 'positive' : 'negative'}" style="width: ${Math.min(Math.abs(margin) + 50, 100)}%"></div>
                                </div>
                                <p class="text-muted" style="font-size: 0.75rem; text-align: right; margin-top: 4px;">Margen: ${margin}%</p>
                            ` : ''}
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="balance-summary">
                <h3>Resumen General</h3>
                <div class="balance-summary-grid">
                    <div class="balance-summary-item">
                        <p>Total Ingresos</p>
                        <p class="text-success">${formatCurrency(stats.ingresoTotal)}</p>
                    </div>
                    <div class="balance-summary-item">
                        <p>Total Gastos</p>
                        <p class="text-danger">${formatCurrency(stats.gastoTotal)}</p>
                    </div>
                    <div class="balance-summary-item">
                        <p>Utilidad Neta</p>
                        <p class="${stats.ingresoTotal - stats.gastoTotal >= 0 ? 'text-info' : 'text-danger'}">${formatCurrency(stats.ingresoTotal - stats.gastoTotal)}</p>
                    </div>
                    <div class="balance-summary-item">
                        <p>Margen Promedio</p>
                        <p class="text-accent">${stats.ingresoTotal > 0 ? (((stats.ingresoTotal - stats.gastoTotal) / stats.ingresoTotal) * 100).toFixed(1) : 0}%</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderFacturas() {
    const vehiculosFacturables = appState.data.vehicles.filter(v => {
        return appState.data.proformas.some(p => p.vehiculoId === v.id && p.version === 'ajustada');
    });

    return `
        <div class="fade-in">
            <div class="page-header">
                <h2 class="page-title">Facturación por Consolidado</h2>
                <button class="btn btn-primary">
                    ${icons.plus} Nueva Factura
                </button>
            </div>

            <div class="card mb-6">
                <div class="card-header">
                    <h3 class="card-title">Vehículos Listos para Facturar</h3>
                </div>
                <div class="card-body" style="padding: 20px;">
                    ${vehiculosFacturables.map(vehicle => {
                        const ordenTrabajo = appState.data.proformas.find(p => p.vehiculoId === vehicle.id && p.version === 'ajustada');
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
                                        <p class="text-muted" style="font-size: 0.875rem;">${vehicle.tieneSeguro ? vehicle.seguro.nombre : 'Cliente particular'}</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <p class="font-bold" style="font-size: 1.125rem;">${formatCurrency(ordenTrabajo?.total || 0)}</p>
                                    <p class="text-muted" style="font-size: 0.875rem;">Orden: ${ordenTrabajo?.numero || '-'}</p>
                                </div>
                            </div>
                        `;
                    }).join('')}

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
                            <label class="form-label">Contacto</label>
                            <input type="text" class="form-input" id="v_seguro_contacto">
                        </div>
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

                <div class="form-group">
                    <label class="form-label">Fotos y Videos</label>
                    <div class="upload-area">
                        ${icons.upload}
                        <p>Arrastra archivos o haz clic para subir</p>
                        <span>JPG, PNG, MP4 hasta 50MB</span>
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
                ${proforma.items.map((item, index) => `
                    <div class="proforma-item" data-id="${item.id}">
                        <input type="text" class="form-input proforma-item-desc" placeholder="Descripción" value="${item.descripcion}">
                        <input type="number" class="form-input proforma-item-qty" placeholder="Cant." value="${item.cantidad}" min="1" onchange="updateProformaSubtotal(this)">
                        <input type="number" class="form-input proforma-item-price" placeholder="Precio" value="${item.precioUnitario}" min="0" onchange="updateProformaSubtotal(this)">
                        <div class="proforma-item-subtotal">${formatCurrency(item.subtotal)}</div>
                        <button class="btn-icon" onclick="removeProformaItem(this)">${icons.trash}</button>
                    </div>
                `).join('')}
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
function navigateTo(view) {
    appState.currentView = view;
    appState.selectedVehicle = null;
    appState.selectedProforma = null;
    updateNavigation();
    render();
}

function updateNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === appState.currentView) {
            btn.classList.add('active');
        }
    });
}

function viewVehicleDetail(vehicleId) {
    appState.selectedVehicle = appState.data.vehicles.find(v => v.id === vehicleId);
    appState.currentView = 'vehicleDetail';
    render();
}

function openModal(type) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    
    switch(type) {
        case 'newVehicle':
            modalContent.innerHTML = renderNewVehicleModal();
            break;
        case 'newProforma':
            modalContent.innerHTML = renderProformaModal();
            modalContent.classList.add('large');
            break;
        case 'ordenTrabajo':
            modalContent.innerHTML = renderOrdenTrabajoModal();
            modalContent.classList.add('large');
            calculateProformaTotal();
            break;
        case 'newGasto':
            modalContent.innerHTML = renderGastoModal();
            break;
    }
    
    modalOverlay.classList.add('active');
}

function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    modalOverlay.classList.remove('active');
    modalContent.classList.remove('large');
}

function openProformaModal(vehicleId) {
    appState.selectedVehicle = appState.data.vehicles.find(v => v.id === vehicleId);
    openModal('newProforma');
}

function openGastoModal(vehicleId) {
    appState.selectedVehicle = appState.data.vehicles.find(v => v.id === vehicleId);
    openModal('newGasto');
}

function openOrdenTrabajoModal(proformaId) {
    appState.selectedProforma = appState.data.proformas.find(p => p.id === proformaId);
    openModal('ordenTrabajo');
}

// ============================================
// FUNCIONES DE FORMULARIOS
// ============================================
function toggleSeguroFields() {
    const checkbox = document.getElementById('v_tiene_seguro');
    const fields = document.getElementById('seguroFields');
    fields.style.display = checkbox.checked ? 'block' : 'none';
}

function toggleGastoFields() {
    const tipo = document.getElementById('g_tipo').value;
    const proveedorField = document.getElementById('proveedorField');
    const trabajadorField = document.getElementById('trabajadorField');
    
    if (tipo === 'mano_obra') {
        proveedorField.style.display = 'none';
        trabajadorField.style.display = 'block';
    } else {
        proveedorField.style.display = 'block';
        trabajadorField.style.display = 'none';
    }
}

function handleSearch(value) {
    appState.searchTerm = value;
    render();
}

function filterBySucursal(sucursal) {
    appState.selectedSucursal = sucursal;
    document.getElementById('sucursalFilter').value = sucursal;
    render();
}

// ============================================
// FUNCIONES DE PROFORMA
// ============================================
let proformaItemCounter = 1;

function addProformaItem() {
    proformaItemCounter++;
    const container = document.getElementById('proformaItems');
    const newItem = document.createElement('div');
    newItem.className = 'proforma-item';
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
    const items = document.querySelectorAll('.proforma-item');
    if (items.length > 1) {
        btn.closest('.proforma-item').remove();
        calculateProformaTotal();
    }
}

function updateProformaSubtotal(input) {
    const item = input.closest('.proforma-item');
    const qty = parseFloat(item.querySelector('.proforma-item-qty').value) || 0;
    const price = parseFloat(item.querySelector('.proforma-item-price').value) || 0;
    const subtotal = qty * price;
    item.querySelector('.proforma-item-subtotal').textContent = formatCurrency(subtotal);
    calculateProformaTotal();
}

function calculateProformaTotal() {
    let total = 0;
    document.querySelectorAll('.proforma-item').forEach(item => {
        const qty = parseFloat(item.querySelector('.proforma-item-qty').value) || 0;
        const price = parseFloat(item.querySelector('.proforma-item-price').value) || 0;
        total += qty * price;
    });
    document.getElementById('proformaTotal').textContent = formatCurrency(total);
}

function getProformaItems() {
    const items = [];
    document.querySelectorAll('.proforma-item').forEach((item, index) => {
        const desc = item.querySelector('.proforma-item-desc').value;
        const qty = parseFloat(item.querySelector('.proforma-item-qty').value) || 0;
        const price = parseFloat(item.querySelector('.proforma-item-price').value) || 0;
        if (desc && qty > 0) {
            items.push({
                id: index + 1,
                descripcion: desc,
                cantidad: qty,
                precioUnitario: price,
                subtotal: qty * price
            });
        }
    });
    return items;
}

// ============================================
// FUNCIONES DE GUARDADO
// ============================================
function saveVehicle() {
    const placa = document.getElementById('v_placa').value.toUpperCase();
    const clienteNombre = document.getElementById('v_cliente_nombre').value;

    if (!placa || !clienteNombre) {
        alert('Por favor complete los campos obligatorios');
        return;
    }

    const newVehicle = {
        id: generateId(appState.data.vehicles),
        placa: placa,
        marca: document.getElementById('v_marca').value,
        modelo: document.getElementById('v_modelo').value,
        anio: document.getElementById('v_anio').value,
        color: document.getElementById('v_color').value,
        estado: 'Ingresado',
        sucursal: document.getElementById('v_sucursal').value,
        fechaIngreso: new Date().toISOString().split('T')[0],
        cliente: {
            nombre: clienteNombre,
            cedula: document.getElementById('v_cliente_cedula').value,
            telefono: document.getElementById('v_cliente_telefono').value,
            email: document.getElementById('v_cliente_email').value
        },
        tieneSeguro: document.getElementById('v_tiene_seguro').checked,
        seguro: document.getElementById('v_tiene_seguro').checked ? {
            nombre: document.getElementById('v_seguro_nombre').value,
            poliza: document.getElementById('v_seguro_poliza').value,
            contacto: document.getElementById('v_seguro_contacto').value,
            telefonoSeguro: document.getElementById('v_seguro_telefono').value
        } : null,
        descripcionDanios: document.getElementById('v_descripcion').value,
        fotos: [],
        videos: []
    };

    appState.data.vehicles.push(newVehicle);
    closeModal();
    render();
}

function saveProforma() {
    const items = getProformaItems();
    if (items.length === 0) {
        alert('Agregue al menos un item a la proforma');
        return;
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const vehicle = appState.selectedVehicle;

    const newProforma = {
        id: generateId(appState.data.proformas),
        vehiculoId: vehicle.id,
        placa: vehicle.placa,
        numero: `PRO-${new Date().getFullYear()}-${String(appState.data.proformas.length + 1).padStart(3, '0')}`,
        fecha: new Date().toISOString().split('T')[0],
        version: 'original',
        estado: 'Pendiente',
        items: items,
        total: total,
        observaciones: document.getElementById('proformaObservaciones').value
    };

    appState.data.proformas.push(newProforma);
    closeModal();
    render();
}

function saveOrdenTrabajo() {
    const items = getProformaItems();
    if (items.length === 0) {
        alert('La orden de trabajo debe tener al menos un item');
        return;
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);
    const originalProforma = appState.selectedProforma;

    const newOrden = {
        id: generateId(appState.data.proformas),
        vehiculoId: originalProforma.vehiculoId,
        placa: originalProforma.placa,
        numero: `${originalProforma.numero}-A`,
        fecha: new Date().toISOString().split('T')[0],
        version: 'ajustada',
        estado: 'Aprobada - Orden de trabajo',
        items: items,
        total: total,
        observaciones: document.getElementById('proformaObservaciones').value,
        proformaOriginalId: originalProforma.id
    };

    // Actualizar proforma original
    const originalIndex = appState.data.proformas.findIndex(p => p.id === originalProforma.id);
    appState.data.proformas[originalIndex].estado = 'Procesada por seguro';

    // Actualizar estado del vehículo
    const vehicleIndex = appState.data.vehicles.findIndex(v => v.id === originalProforma.vehiculoId);
    appState.data.vehicles[vehicleIndex].estado = 'En reparación';

    appState.data.proformas.push(newOrden);
    closeModal();
    render();
}

function saveGasto() {
    const concepto = document.getElementById('g_concepto').value;
    const monto = parseFloat(document.getElementById('g_monto').value);
    
    if (!concepto || !monto) {
        alert('Complete todos los campos');
        return;
    }

    const vehicle = appState.selectedVehicle;
    const tipo = document.getElementById('g_tipo').value;

    const newGasto = {
        id: generateId(appState.data.gastos),
        vehiculoId: vehicle.id,
        placa: vehicle.placa,
        fecha: new Date().toISOString().split('T')[0],
        concepto: concepto,
        monto: monto,
        tipo: tipo,
        ordenCompra: document.getElementById('g_orden').value || `OC-${String(appState.data.gastos.length + 1).padStart(3, '0')}`,
        proveedor: tipo !== 'mano_obra' ? document.getElementById('g_proveedor').value : '',
        trabajador: tipo === 'mano_obra' ? document.getElementById('g_trabajador').value : ''
    };

    appState.data.gastos.push(newGasto);
    closeModal();
    render();
}

// ============================================
// RENDERIZADO PRINCIPAL
// ============================================
function render() {
    const mainContent = document.getElementById('mainContent');
    
    switch(appState.currentView) {
        case 'dashboard':
            mainContent.innerHTML = renderDashboard();
            break;
        case 'vehicles':
            mainContent.innerHTML = renderVehicles();
            break;
        case 'vehicleDetail':
            mainContent.innerHTML = renderVehicleDetail();
            break;
        case 'proformas':
            mainContent.innerHTML = renderProformas();
            break;
        case 'ordenes':
            mainContent.innerHTML = renderOrdenes();
            break;
        case 'gastos':
            mainContent.innerHTML = renderGastos();
            break;
        case 'balance':
            mainContent.innerHTML = renderBalance();
            break;
        case 'facturas':
            mainContent.innerHTML = renderFacturas();
            break;
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Event listeners para navegación
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            navigateTo(btn.dataset.view);
        });
    });

    // Event listener para filtro de sucursal
    document.getElementById('sucursalFilter').addEventListener('change', (e) => {
        appState.selectedSucursal = e.target.value;
        render();
    });

    // Cerrar modal al hacer clic fuera
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'modalOverlay') {
            closeModal();
        }
    });

    // Render inicial
    render();
});
