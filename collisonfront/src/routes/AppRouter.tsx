import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ROUTES } from './routes'
import { PrivateRoute } from './PrivateRoute'
import { AuthLayout } from '@/components/templates/AuthLayout/AuthLayout'
import { MainLayout } from '@/components/templates/MainLayout/MainLayout'
import { Login } from '@/pages/auth/Login'
import { Dashboard } from '@/pages/dashboard/Dashboard'
import { VehicleList } from '@/pages/vehicles/VehicleList'
import { ProformaList } from '@/pages/proformas/ProformaList'
import { WorkOrderList } from '@/pages/work-orders/WorkOrderList'
import { ExpenseList } from '@/pages/expenses/ExpenseList'
import { InvoiceList } from '@/pages/invoices/InvoiceList'
import { KanbanView } from '@/pages/kanban/KanbanView'
import { ReportsDashboard } from '@/pages/reports/ReportsDashboard'
import { DiagnosisView } from '@/pages/diagnosis/DiagnosisView'
import { Users } from '@/pages/settings/Users'

// Componentes placeholder para rutas pendientes
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex h-[60vh] items-center justify-center">
    <div className="text-center">
      <h1 className="mb-4 text-3xl font-bold text-white">{title}</h1>
      <p className="text-gray-400">Esta página está en desarrollo</p>
    </div>
  </div>
)

export const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: ROUTES.LOGIN,
      element: (
        <AuthLayout>
          <Login />
        </AuthLayout>
      ),
    },
    {
      element: <PrivateRoute />,
      children: [
        {
          element: <MainLayout />,
          children: [
            {
              path: ROUTES.DASHBOARD,
              element: <Dashboard />,
            },
            {
              path: ROUTES.KANBAN,
              element: <KanbanView />,
            },
            {
              path: ROUTES.VEHICLES,
              element: <VehicleList />,
            },
            {
              path: ROUTES.VEHICLE_NEW,
              element: <PlaceholderPage title="Nuevo Vehículo" />,
            },
            {
              path: ROUTES.VEHICLE_EDIT,
              element: <PlaceholderPage title="Editar Vehículo" />,
            },
            {
              path: ROUTES.VEHICLE_DETAIL,
              element: <PlaceholderPage title="Detalle del Vehículo" />,
            },
            {
              path: ROUTES.CLIENTS,
              element: <PlaceholderPage title="Clientes" />,
            },
            {
              path: ROUTES.PROFORMAS,
              element: <ProformaList />,
            },
            {
              path: ROUTES.PROFORMA_NEW,
              element: <PlaceholderPage title="Nueva Proforma" />,
            },
            {
              path: ROUTES.PROFORMA_EDIT,
              element: <PlaceholderPage title="Editar Proforma" />,
            },
            {
              path: ROUTES.PROFORMA_DETAIL,
              element: <PlaceholderPage title="Detalle de Proforma" />,
            },
            {
              path: ROUTES.WORK_ORDERS,
              element: <WorkOrderList />,
            },
            {
              path: ROUTES.WORK_ORDER_NEW,
              element: <PlaceholderPage title="Nueva Orden de Trabajo" />,
            },
            {
              path: ROUTES.WORK_ORDER_DETAIL,
              element: <PlaceholderPage title="Detalle de Orden de Trabajo" />,
            },
            {
              path: ROUTES.EXPENSES,
              element: <ExpenseList />,
            },
            {
              path: ROUTES.EXPENSE_NEW,
              element: <PlaceholderPage title="Nuevo Gasto" />,
            },
            {
              path: ROUTES.EXPENSE_DETAIL,
              element: <PlaceholderPage title="Detalle de Gasto" />,
            },
            {
              path: ROUTES.INVOICES,
              element: <InvoiceList />,
            },
            {
              path: ROUTES.INVOICE_NEW,
              element: <PlaceholderPage title="Nueva Factura" />,
            },
            {
              path: ROUTES.INVOICE_DETAIL,
              element: <PlaceholderPage title="Detalle de Factura" />,
            },
            {
              path: ROUTES.REPORTS,
              element: <ReportsDashboard />,
            },
            {
              path: ROUTES.DIAGNOSIS,
              element: <DiagnosisView />,
            },
            {
              path: ROUTES.SETTINGS_USERS,
              element: <Users />,
            },
            {
              path: ROUTES.SETTINGS_ROLES,
              element: <PlaceholderPage title="Roles" />,
            },
            {
              path: ROUTES.SETTINGS_BRANCHES,
              element: <PlaceholderPage title="Sucursales" />,
            },
            {
              path: ROUTES.SETTINGS_KANBAN,
              element: <PlaceholderPage title="Etapas Kanban" />,
            },
            // Ruta catch-all para 404
            {
              path: '*',
              element: (
                <div className="flex h-[60vh] items-center justify-center">
                  <div className="text-center">
                    <h1 className="mb-4 text-4xl font-bold text-white">404</h1>
                    <p className="mb-4 text-gray-400">Página no encontrada</p>
                    <a
                      href="/"
                      className="text-primary-500 hover:text-primary-400"
                    >
                      Volver al Dashboard
                    </a>
                  </div>
                </div>
              ),
            },
          ],
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}
