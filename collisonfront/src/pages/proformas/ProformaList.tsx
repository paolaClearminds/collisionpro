import { useState } from 'react'
import { Search, Eye, Download, Edit, FileSpreadsheet } from 'lucide-react'
import * as XLSX from 'xlsx'
import { Button } from '@/components/atoms/Button/Button'
import { Input } from '@/components/atoms/Input/Input'
import { Badge } from '@/components/atoms/Badge/Badge'
import { DateRangePicker } from '@/components/molecules/DateRangePicker/DateRangePicker'
import { formatCurrency, formatDate } from '@/utils/formatters'
import toast from 'react-hot-toast'

// Mock data basado en las capturas
const mockProformas = [
  {
    id: '1',
    numero: 'PRO-2024-001',
    placa: 'PBX-1234',
    fecha: '2024-01-16',
    creado_por: 'María García',
    version: 'Original',
    estado: 'Enviado a Seguro',
    total: 1280.0,
    vehiculo: {
      marca: 'Toyota',
      modelo: 'Corolla',
      anio: 2022,
      cliente: {
        nombre: 'Juan Pérez',
      },
      seguro: {
        nombre: 'Seguros Equinoccial',
        contacto: 'contacto@segurosequinoccial.com',
      },
    },
    items: [
      { descripcion: 'Enderezada delantera', cantidad: 1, precioUnitario: 120.0, subtotal: 120.0 },
      { descripcion: 'Pintura completa', cantidad: 1, precioUnitario: 450.0, subtotal: 450.0 },
      { descripcion: 'Parachoque delantero', cantidad: 1, precioUnitario: 180.0, subtotal: 180.0 },
      { descripcion: 'Guardafango izquierdo', cantidad: 1, precioUnitario: 150.0, subtotal: 150.0 },
      { descripcion: 'TFT - Grúa', cantidad: 1, precioUnitario: 150.0, subtotal: 150.0 },
      { descripcion: 'Materiales varios', cantidad: 1, precioUnitario: 230.0, subtotal: 230.0 },
    ],
    observaciones: 'Vehículo con daños moderados en la parte delantera',
  },
  {
    id: '2',
    numero: 'PRO-2024-002',
    placa: 'PCH-9012',
    fecha: '2024-01-11',
    creado_por: 'Ana Rodríguez',
    version: 'Original',
    estado: 'Procesado por Seguro',
    total: 725.0,
    vehiculo: {
      marca: 'Kia',
      modelo: 'Rio',
      anio: 2023,
      cliente: {
        nombre: 'Carlos Mendoza',
      },
      seguro: {
        nombre: 'AIG Metropolitana',
        contacto: 'contacto@aig.com',
      },
    },
    items: [
      { descripcion: 'Pintura trasera', cantidad: 1, precioUnitario: 300.0, subtotal: 300.0 },
      { descripcion: 'Bumper trasero', cantidad: 1, precioUnitario: 150.0, subtotal: 150.0 },
      { descripcion: 'Mano de obra pintura', cantidad: 1, precioUnitario: 80.0, subtotal: 80.0 },
      { descripcion: 'Materiales', cantidad: 1, precioUnitario: 195.0, subtotal: 195.0 },
    ],
    observaciones: '',
  },
  {
    id: '3',
    numero: 'PRO-2024-003',
    placa: 'GYE-9999',
    fecha: '2024-01-21',
    creado_por: 'Asesor Guayaquil',
    version: 'Original',
    estado: 'Pendiente',
    total: 1510.0,
    vehiculo: {
      marca: 'Nissan',
      modelo: 'Versa',
      anio: 2020,
      cliente: {
        nombre: 'Roberto Sánchez',
      },
      seguro: {
        nombre: 'Seguros del Pacífico',
        contacto: 'contacto@segurospacifico.com',
      },
    },
    items: [
      { descripcion: 'Enderezada completa', cantidad: 1, precioUnitario: 250.0, subtotal: 250.0 },
      { descripcion: 'Pintura completa', cantidad: 1, precioUnitario: 500.0, subtotal: 500.0 },
      { descripcion: 'Repuestos varios', cantidad: 1, precioUnitario: 450.0, subtotal: 450.0 },
      { descripcion: 'Mano de obra', cantidad: 1, precioUnitario: 310.0, subtotal: 310.0 },
    ],
    observaciones: 'Daños extensos en ambos lados',
  },
  {
    id: '4',
    numero: 'PRO-2024-004',
    placa: 'QN-5555',
    fecha: '2024-01-23',
    creado_por: 'Asesor Quito Norte',
    version: 'Original',
    estado: 'Enviado a Seguro',
    total: 1215.0,
    vehiculo: {
      marca: 'Hyundai',
      modelo: 'Elantra',
      anio: 2023,
      cliente: {
        nombre: 'María González',
      },
      seguro: {
        nombre: 'Allianz Seguros',
        contacto: 'contacto@allianz.com',
      },
    },
    items: [
      { descripcion: 'Guardafango genérico', cantidad: 1, precioUnitario: 220.0, subtotal: 220.0 },
      { descripcion: 'Pintura lateral', cantidad: 1, precioUnitario: 350.0, subtotal: 350.0 },
      { descripcion: 'Enderezada lateral', cantidad: 1, precioUnitario: 180.0, subtotal: 180.0 },
      { descripcion: 'Mano de obra', cantidad: 1, precioUnitario: 200.0, subtotal: 200.0 },
      { descripcion: 'Materiales', cantidad: 1, precioUnitario: 265.0, subtotal: 265.0 },
    ],
    observaciones: '',
  },
]

export const ProformaList = () => {
  const [filters, setFilters] = useState({
    placa: '',
    cliente: '',
    seguro: '',
    proforma: '',
    estado: 'Todos los estados',
    fechaInicio: '',
    fechaFin: '',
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
  }

  const downloadProformaExcel = (proformaId: string) => {
    const proforma = mockProformas.find((p) => p.id === proformaId)
    if (!proforma) {
      toast.error('Proforma no encontrada')
      return
    }

    const vehicle = proforma.vehiculo

    // Crear datos para Excel
    const data = [
      ['PROFORMA', proforma.numero],
      ['Fecha', formatDate(proforma.fecha)],
      ['Placa', proforma.placa],
      ['Cliente', vehicle?.cliente?.nombre || ''],
      ['Seguro', vehicle?.seguro?.nombre || 'Sin seguro'],
      [''],
      ['ÍTEM', 'DESCRIPCIÓN', 'CANTIDAD', 'PRECIO UNITARIO', 'SUBTOTAL'],
    ]

    proforma.items.forEach((item, index) => {
      data.push([
        String(index + 1),
        item.descripcion,
        String(item.cantidad),
        formatCurrency(item.precioUnitario),
        formatCurrency(item.subtotal),
      ])
    })

    data.push([''])
    data.push(['TOTAL', '', '', '', formatCurrency(proforma.total)])
    if (proforma.observaciones) {
      data.push([''])
      data.push(['Observaciones', proforma.observaciones])
    }

    // Crear workbook
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.aoa_to_sheet(data)

    // Ajustar anchos de columna
    ws['!cols'] = [
      { wch: 10 },
      { wch: 40 },
      { wch: 12 },
      { wch: 15 },
      { wch: 15 },
    ] as XLSX.ColInfo[]

    XLSX.utils.book_append_sheet(wb, ws, 'Proforma')
    XLSX.writeFile(wb, `Proforma_${proforma.numero}.xlsx`)

    // Abrir Gmail en nueva pestaña
    setTimeout(() => {
      const emailSeguro = vehicle?.seguro?.contacto || ''
      const contactoSeguro = vehicle?.seguro?.nombre || 'Estimado/a'

      const subject = `Proforma ${proforma.numero} - Vehículo ${proforma.placa} (Excel)`
      const body =
        `Estimado/a ${contactoSeguro},\n\n` +
        `Adjunto encontrará la proforma ${proforma.numero} en formato Excel para el vehículo ${proforma.placa}.\n\n` +
        `Detalles:\n` +
        `- Cliente: ${vehicle?.cliente?.nombre || ''}\n` +
        `- Vehículo: ${vehicle?.marca || ''} ${vehicle?.modelo || ''}\n` +
        `- Total: ${formatCurrency(proforma.total)}\n\n` +
        `Por favor, adjunte manualmente el archivo Excel descargado.\n\n` +
        `Saludos cordiales,\n` +
        `Collision Pro`

      // Construir URL de Gmail
      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(emailSeguro)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`

      // Abrir Gmail en nueva pestaña
      window.open(gmailUrl, '_blank')
      toast.success('Excel descargado. Gmail abierto en nueva pestaña')
    }, 500)
  }

  const downloadProformaPDF = async (proformaId: string) => {
    const proforma = mockProformas.find((p) => p.id === proformaId)
    if (!proforma) {
      toast.error('Proforma no encontrada')
      return
    }

    const vehicle = proforma.vehiculo

    // Importar jsPDF dinámicamente
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()

    // Encabezado
    doc.setFontSize(18)
    doc.text('PROFORMA', 105, 20, { align: 'center' })

    doc.setFontSize(12)
    doc.text(`Número: ${proforma.numero}`, 20, 35)
    doc.text(`Fecha: ${formatDate(proforma.fecha)}`, 20, 42)
    doc.text(`Placa: ${proforma.placa}`, 20, 49)
    doc.text(`Cliente: ${vehicle?.cliente?.nombre || ''}`, 20, 56)
    doc.text(`Seguro: ${vehicle?.seguro?.nombre || 'Sin seguro'}`, 20, 63)

    // Tabla de items
    let y = 75
    doc.setFontSize(10)
    doc.text('Ítem', 20, y)
    doc.text('Descripción', 40, y)
    doc.text('Cant.', 120, y)
    doc.text('P. Unit.', 140, y)
    doc.text('Subtotal', 170, y)

    y += 7
    doc.line(20, y, 190, y)
    y += 5

    proforma.items.forEach((item, index) => {
      doc.text((index + 1).toString(), 20, y)
      doc.text(item.descripcion.substring(0, 40), 40, y)
      doc.text(item.cantidad.toString(), 120, y)
      doc.text(formatCurrency(item.precioUnitario), 140, y)
      doc.text(formatCurrency(item.subtotal), 170, y)
      y += 7
    })

    y += 5
    doc.line(20, y, 190, y)
    y += 7

    doc.setFontSize(12)
    doc.text('TOTAL:', 140, y)
    doc.text(formatCurrency(proforma.total), 170, y)

    if (proforma.observaciones) {
      y += 10
      doc.setFontSize(10)
      doc.text('Observaciones:', 20, y)
      y += 5
      const splitObservaciones = doc.splitTextToSize(proforma.observaciones, 170)
      doc.text(splitObservaciones, 20, y)
    }

    // Guardar el PDF primero
    doc.save(`Proforma_${proforma.numero}.pdf`)

    // Abrir Gmail directamente con datos pre-llenados
    setTimeout(() => {
      const emailSeguro = vehicle?.seguro?.contacto || ''
      const contactoSeguro = vehicle?.seguro?.nombre || 'Estimado/a'

      const subject = `Proforma ${proforma.numero} - Vehículo ${proforma.placa}`
      const body =
        `Estimado/a ${contactoSeguro},\n\n` +
        `Adjunto encontrará la proforma ${proforma.numero} para el vehículo ${proforma.placa}.\n\n` +
        `Detalles:\n` +
        `- Cliente: ${vehicle?.cliente?.nombre || ''}\n` +
        `- Vehículo: ${vehicle?.marca || ''} ${vehicle?.modelo || ''} ${vehicle?.anio || ''}\n` +
        `- Total: ${formatCurrency(proforma.total)}\n\n` +
        `Por favor, adjunte manualmente el archivo PDF que se descargó automáticamente.\n\n` +
        `Quedamos atentos a su respuesta.\n\n` +
        `Saludos cordiales,\n` +
        `Collision Pro`

      // Construir URL de Gmail
      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(emailSeguro)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`

      // Abrir Gmail en nueva pestaña
      window.open(gmailUrl, '_blank')
      toast.success('PDF descargado. Gmail abierto en nueva pestaña')
    }, 500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-white">Proformas</h1>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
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
          <select
            value={filters.estado}
            onChange={(e) => setFilters({ ...filters, estado: e.target.value })}
            className="rounded-lg border border-dark-600 bg-dark-800 px-4 py-2 text-gray-100 focus:border-primary-500 focus:outline-none"
          >
            <option>Todos los estados</option>
            <option>Borrador</option>
            <option>Enviado a Seguro</option>
            <option>Procesado por Seguro</option>
            <option>Pendiente</option>
            <option>Aprobada</option>
            <option>Rechazada</option>
          </select>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">NÚMERO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">PLACA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">FECHA</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">
                CREADO POR
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">VERSIÓN</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ESTADO</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">TOTAL</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {mockProformas.map((proforma) => (
              <tr key={proforma.id} className="border-b border-dark-700 hover:bg-dark-800">
                <td className="px-4 py-3 text-white">{proforma.numero}</td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-primary-500">{proforma.placa}</span>
                </td>
                <td className="px-4 py-3 text-gray-300">{formatDate(proforma.fecha)}</td>
                <td className="px-4 py-3 text-gray-300">{proforma.creado_por}</td>
                <td className="px-4 py-3">
                  <Badge variant="info">{proforma.version}</Badge>
                </td>
                <td className="px-4 py-3">
                  <select
                    defaultValue={proforma.estado}
                    className="rounded-lg border border-dark-600 bg-dark-800 px-2 py-1 text-sm text-gray-100 focus:border-primary-500 focus:outline-none"
                  >
                    <option>{proforma.estado}</option>
                    <option>Borrador</option>
                    <option>Enviado a Seguro</option>
                    <option>Procesado por Seguro</option>
                    <option>Pendiente</option>
                    <option>Aprobada</option>
                    <option>Rechazada</option>
                  </select>
                </td>
                <td className="px-4 py-3 font-semibold text-white">
                  {formatCurrency(proforma.total)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      className="rounded-lg p-1.5 hover:bg-dark-700"
                      title="Ver detalle"
                    >
                      <Eye className="h-4 w-4 text-gray-400" />
                    </button>
                    <button
                      onClick={() => downloadProformaExcel(proforma.id)}
                      className="rounded-lg p-1.5 hover:bg-dark-700"
                      title="Descargar Excel"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-gray-400" />
                    </button>
                    <button
                      onClick={() => downloadProformaPDF(proforma.id)}
                      className="rounded-lg p-1.5 hover:bg-dark-700"
                      title="Descargar PDF"
                    >
                      <Download className="h-4 w-4 text-gray-400" />
                    </button>
                    <button
                      className="rounded-lg p-1.5 hover:bg-dark-700"
                      title="Editar"
                    >
                      <Edit className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
