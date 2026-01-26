import { Outlet } from 'react-router-dom'
import { Header } from '@/components/organisms/Header/Header'
import { Sidebar } from '@/components/organisms/Sidebar/Sidebar'

export const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-dark-950">
      <Sidebar />
      <div className="flex-1 pl-64">
        <Header />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

