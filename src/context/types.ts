import type { ReactNode } from 'react'
import type { IUser } from '../types/user'

export interface ILoginData {
  email: string
  password: string
}

export interface IAuthContext {
  user: IUser
  handleLogin: (loginData: ILoginData) => void
  handleSignOut: () => void
}

export interface IAuthContextProviderProps {
  children: ReactNode
}
