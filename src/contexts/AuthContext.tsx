"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { User, Session } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"
import type { Workspace } from "@/lib/types"

interface AuthContextType {
  user: User | null
  session: Session | null
  workspace: Workspace | null
  loading: boolean
  error: string | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (
    email: string,
    password: string,
    workspaceName: string
  ) => Promise<void>
  signOut: () => Promise<void>
  refreshWorkspace: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    console.log("AuthContext: Starting session check...")
    // Get initial session
    supabase.auth
      .getSession()
      .then(({ data: { session }, error }) => {
        console.log("AuthContext: Session response:", {
          session: !!session,
          error,
        })
        if (error) {
          console.error("Error getting session:", error)
          setError(error.message)
          setLoading(false)
          return
        }

        setSession(session)
        setUser(session?.user ?? null)
        if (session?.user) {
          fetchWorkspace(session.user.id)
        }
        setLoading(false)
      })
      .catch((error) => {
        console.error("Failed to get session:", error)
        setError("Failed to connect to authentication service")
        setLoading(false)
      })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      setUser(session?.user ?? null)

      if (event === "SIGNED_IN" && session?.user) {
        await fetchWorkspace(session.user.id)
      } else if (event === "SIGNED_OUT") {
        setWorkspace(null)
      }

      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function fetchWorkspace(userId: string) {
    try {
      const { data, error } = await supabase
        .from("workspaces")
        .select("*")
        .eq("owner_id", userId)
        .single()

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching workspace:", error)
      } else if (data) {
        setWorkspace(data)
      }
    } catch (error) {
      console.error("Error fetching workspace:", error)
    }
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
  }

  async function signUp(
    email: string,
    password: string,
    workspaceName: string
  ) {
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    })
    if (signUpError) throw signUpError

    // Create workspace after successful signup
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) {
      const { error: workspaceError } = await supabase
        .from("workspaces")
        .insert({
          owner_id: user.id,
          name: workspaceName,
          plan: "free",
        })
      if (workspaceError) throw workspaceError
    }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async function refreshWorkspace() {
    if (user) {
      await fetchWorkspace(user.id)
    }
  }

  const value = {
    user,
    session,
    workspace,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    refreshWorkspace,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
