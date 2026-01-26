import { useState } from 'react'
import { Search, Plus, Eye, FileText, Mail, Calendar, Building, Shield, User } from 'lucide-react'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { StatusBadge } from '@/components/molecules/StatusBadge/StatusBadge'
import { SearchBar } from '@/components/molecules/SearchBar/SearchBar'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

// Mock data basado en las capturas
const mockVehicles = [
  {
    id: '1',
    placa: 'PBX-1234',
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2022,
    cliente: 'Juan Pérez',
    fecha_ingreso: '2024-01-15',
    sucursal: 'Quito Norte',
    seguro: 'Seguros Equinoccial',
    estado: 'En Reparación',
    balance: 565.0,
  },
  {
    id: '2',
    placa: 'GYE-5678',
    marca: 'Chevrolet',
    modelo: 'Sail',
    anio: 2021,
    cliente: 'Ana Rodríguez',
    fecha_ingreso: '2024-01-18',
    sucursal: 'Guayaquil',
    seguro: 'Sin seguro',
    estado: 'En Proforma',
    balance: null,
  },
  {
    id: '3',
    placa: 'PCH-9012',
    marca: 'Kia',
    modelo: 'Rio',
    anio: 2023,
    cliente: 'Carlos Mendoza',
    fecha_ingreso: '2024-01-10',
    sucursal: 'Quito Sur',
    seguro: 'AIG Metropolitana',
    estado: 'Entregado',
    balance: 420.0,
  },
  {
    id: '4',
    placa: 'GYE-9999',
    marca: 'Nissan',
    modelo: 'Versa',
    anio: 2020,
    cliente: 'Roberto Sánchez',
    fecha_ingreso: '2024-01-20',
    sucursal: 'Guayaquil',
    seguro: 'Seguros del Pacífico',
    estado: 'Control de Calidad',
    balance: null,
  },
  {
    id: '5',
    placa: 'QN-5555',
    marca: 'Hyundai',
    modelo: 'Elantra',
    anio: 2023,
    cliente: 'María González',
    fecha_ingreso: '2024-01-22',
    sucursal: 'Quito Norte',
    seguro: 'Allianz Seguros',
    estado: 'Recepción',
    balance: null,
  },
  {
    id: '6',
    placa: 'QS-7777',
    marca: 'Mazda',
    modelo: '3',
    anio: 2022,
    cliente: 'Pedro Vásquez',
    fecha_ingreso: '2024-01-05',
    sucursal: 'Quito Sur',
    seguro: 'Seguros Equinoccial',
    estado: 'Entregado',
    balance: null,
  },
]

export const VehicleList = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    placa: '',
    cliente: '',
    seguro: '',
    proforma: '',
    estado: 'Todos los estados',
    fechaInicio: '',
    fechaFin: '',
  })

  const getPlatePrefix = (placa: string) => {
    return placa.split('-')[0]
  }

  const filteredVehicles = mockVehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.cliente.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const clearFilters = () => {
    setFilters({
      placa: '',
      cliente: '',
      seguro: '',
      proforma: '',
      estado: 'Todos los estados',
      fechaInicio: '',
      fechaFin: '',
    })
    setSearchTerm('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Vehículos</h1>
        <Button variant="primary" className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Vehículo
        </Button>
      </div>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por placa..."
              value={filters.placa}
              onChange={(e) => setFilters({ ...filters, placa: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por cliente..."
              value={filters.cliente}
              onChange={(e) => setFilters({ ...filters, cliente: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar por seguro..."
              value={filters.seguro}
              onChange={(e) => setFilters({ ...filters, seguro: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Número de proforma..."
              value={filters.proforma}
              onChange={(e) => setFilters({ ...filters, proforma: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <select
            value={filters.estado}
            onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
            className="rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 focus:border-primary-500 focus:outline-none"
          >
            <option>Todos los estados</option>
            <option>Recepción</option>
            <option>En Proforma</option>
            <option>En Reparación</option>
            <option>Control de Calidad</option>
            <option>Entregado</option>
          </select>
          <DateRangePicker
            startDate={filters.fechaInicio}
            endDate={filters.fechaFin}
            onStartDateChange={(date) => setFilters({ ...filters, fechaInicio: date })}
            onEndDateChange={(date) => setFilters({ ...filters, fechaFin: date })}
          />
        </div>
        <Button variant="primary" onClick={clearFilters}>
          Limpiar filtros
        </Button>
      </div>

      {/* General Search */}
      <SearchBar
        placeholder="Buscar por placa o cliente..."
        value={searchTerm}
        onChange={setSearchTerm}
      />

      {/* Vehicle Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id} className="card card-hover">
            {/* Plate Badge */}
            <div className="mb-4 flex items-center gap-2">
              <Badge variant="primary" className="text-sm font-bold">
                {getPlatePrefix(vehicle.placa)}
              </Badge>
              <span className="text-lg font-bold text-white">{vehicle.placa}</span>
            </div>

            {/* Vehicle Info */}
            <h3 className="mb-2 text-lg font-semibold text-white">
              {vehicle.marca} {vehicle.modelo} {vehicle.anio}
            </h3>

            {/* Status */}
            <div className="mb-4">
              <StatusBadge status={vehicle.estado} type="vehicle" />
            </div>

            {/* Details */}
            <div className="mb-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="h-4 w-4" />
                {vehicle.cliente}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar className="h-4 w-4" />
                {formatDate(vehicle.fecha_ingreso)}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Building className="h-4 w-4" />
                {vehicle.sucursal}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="h-4 w-4" />
                {vehicle.seguro}
              </div>
            </div>

            {/* Balance */}
            {vehicle.balance !== null && (
              <div className="mb-4">
                <p className="text-sm text-gray-400">Balance:</p>
                <p className="text-lg font-bold text-green-400">
                  {formatCurrency(vehicle.balance)}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" className="flex-1">
                <Eye className="mr-2 h-4 w-4" />
                Ver detalle
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <FileText className="mr-2 h-4 w-4" />
                Nueva Proforma
              </Button>
              <Button variant="primary" size="sm" className="flex-1">
                <Mail className="mr-2 h-4 w-4" />
                Enviar correo
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

