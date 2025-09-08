import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)
export const useAuth = ()=> useContext(AuthContext)

export function AuthProvider({children}){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const saved = localStorage.getItem('africa:user')
    if(saved) setUser(JSON.parse(saved))
  },[])

  const login = ({username, password})=>{
    // Demo auth: any user with password length>=4 is accepted
    if(password.length < 4) throw new Error('Credenciales inválidas')
    const u = { username, token: 'demo-token' }
    setUser(u)
    localStorage.setItem('africa:user', JSON.stringify(u))
  }
  const register = ({username, email, password})=>{
    if(password.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres')
    const u = { username, email, token: 'demo-token' }
    setUser(u)
    localStorage.setItem('africa:user', JSON.stringify(u))
  }
  const logout = ()=>{
    setUser(null); localStorage.removeItem('africa:user')
  }
  return <AuthContext.Provider value={{user, login, register, logout}}>{children}</AuthContext.Provider>
}
