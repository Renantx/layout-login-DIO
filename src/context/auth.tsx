import { createContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { IUser } from '../types/user'
import type {
  IAuthContext,
  IAuthContextProviderProps,
  ILoginData,
} from './types'

const DEMO_USERS = [
  { id: '1', name: 'Usuário DIO', email: 'dio@email.com', password: '12345678' },
  { id: '2', name: 'Dev React', email: 'react@email.com', password: '12345678' },
]

export const AuthContext = createContext({} as IAuthContext)

export const AuthContextProvider = ({
  children,
}: IAuthContextProviderProps) => {
  const [user, setUser] = useState({} as IUser)
  const navigate = useNavigate()

  const handleLogin = (loginData: ILoginData) => {
    const foundUser = DEMO_USERS.find(
      (item) =>
        item.email === loginData.email && item.password === loginData.password,
    )

    if (foundUser) {
      setUser({
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      })
      navigate('/feed')
      return
    }

    alert('E-mail ou senha inválidos.')
  }

  const handleSignOut = () => {
    setUser({} as IUser)
    navigate('/')
  }

  return (
    <AuthContext.Provider value={{ user, handleLogin, handleSignOut }}>
      {children}
    </AuthContext.Provider>
  )
}
