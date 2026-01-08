"use client"

import { createContext, useState, useContext, useEffect } from "react"
import axios from "axios"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      const token = sessionStorage.getItem("token")
      if (token) {
        try {
          const response = await axios.get("/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
          })
          setUser(response.data.user)
        } catch (err) {
          sessionStorage.removeItem("token")
          setError("Session expired")
        }
      }
      setLoading(false)
    }
    checkAuth()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await axios.post("/auth/login", { email, password })
      const { token, user } = response.data
      sessionStorage.setItem("token", token)
      setUser(user)
      setError(null)
      return { success: true }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Login failed"
      setError(errorMsg)
      return { success: false, error: errorMsg }
    }
  }

  const signup = async (email, password, name) => {
    try {
      // Register user and get token directly
      const response = await axios.post("/auth/register", { name, email, password })
      const { token, user } = response.data
      sessionStorage.setItem("token", token)
      setUser(user)
      setError(null)
      return { success: true }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Signup failed"
      setError(errorMsg)
      return { success: false, error: errorMsg }
    }
  }

  const logout = () => {
    sessionStorage.removeItem("token")
    setUser(null)
    setError(null)
  }
  return <AuthContext.Provider value={{ user, loading, error, login, signup, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
