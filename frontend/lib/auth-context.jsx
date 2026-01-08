"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = sessionStorage.getItem("token")
    const userData = sessionStorage.getItem("user")
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
  // Use Vite env var when provided (VITE_API_URL). In development we rely on the dev server proxy so
  // leave base empty which keeps requests relative (e.g. `/auth/login`).
  const base = import.meta.env.VITE_API_URL || ""
  const response = await fetch(`${base}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      if (data.token) {
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))
        setUser(data.user)
        return data
      }
      throw new Error(data.message || "Login failed")
    } catch (error) {
      throw error
    }
  }

  const register = async (name, email, password) => {
    try {
      const base = import.meta.env.VITE_API_URL || ""
      // Backend expects `name` for registration
      const response = await fetch(`${base}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || "Signup failed")
      // After successful registration, log the user in to obtain token and user
      return await login(email, password)
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("user")
    setUser(null)
  }

  // Provide both `register` and `signup` keys so components using either name work.
  return (
    <AuthContext.Provider value={{ user, loading, login, register, signup: register, logout }}>
      {children}
    </AuthContext.Provider>
  )

}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
