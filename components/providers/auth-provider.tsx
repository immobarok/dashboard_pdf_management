"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react"
import { useRouter } from "next/navigation"

interface AuthContextType {
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("demo_auth")
    if (auth === "true") setIsAuthenticated(true)
    setMounted(true)
  }, [])

  const login = (email: string, password: string) => {
    if (email === "admin@demo.com" && password === "admin123") {
      localStorage.setItem("demo_auth", "true")
      setIsAuthenticated(true)
      router.push("/dashboard")
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("demo_auth")
    setIsAuthenticated(false)
    router.push("/login")
  }

  if (!mounted) return null

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
