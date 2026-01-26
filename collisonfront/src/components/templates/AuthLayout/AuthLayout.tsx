import { ReactNode } from 'react'

export interface AuthLayoutProps {
  children: ReactNode
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return <div className="min-h-screen bg-dark-950">{children}</div>
}

