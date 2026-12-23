import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/social'
import { TOKEN_KEY } from '../services/api'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const setSession = (token, nextUser) => { if (token) localStorage.setItem(TOKEN_KEY, token); if (nextUser) setUser(nextUser) }
  const logout = () => { localStorage.removeItem(TOKEN_KEY); setUser(null) }
  useEffect(() => {
    const expired = () => logout()
    window.addEventListener('auth-expired', expired)
    const load = async () => {
      if (!localStorage.getItem(TOKEN_KEY)) { setLoading(false); return }
      try { const result = await authService.me(); setUser(result?.data?.user || result?.data || result?.user || null) }
      catch { logout() } finally { setLoading(false) }
    }
    load()
    return () => window.removeEventListener('auth-expired', expired)
  }, [])
  return <AuthContext.Provider value={{ user, setUser, setSession, logout, loading }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
