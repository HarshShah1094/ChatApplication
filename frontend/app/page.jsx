"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AuthProvider } from "@/lib/auth-context"
import { ChatProvider } from "@/lib/chat-context"
import LoginPage from "@/components/login-page"
import SignupPage from "@/components/signup-page"
import ChatPage from "@/components/chat-page"

export default function Page() {
  const [pageState, setPageState] = useState("loading")
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setPageState("chat")
    } else {
      setPageState("login")
    }
  }, [])

  if (pageState === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <ChatProvider>
        {pageState === "login" && (
          <LoginPage onSuccess={() => setPageState("chat")} onSignupClick={() => setPageState("signup")} />
        )}
        {pageState === "signup" && (
          <SignupPage onSuccess={() => setPageState("chat")} onLoginClick={() => setPageState("login")} />
        )}
        {pageState === "chat" && <ChatPage onLogout={() => setPageState("login")} />}
      </ChatProvider>
    </AuthProvider>
  )
}
