"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef,
  ReactNode,
} from 'react'
import { User, Session, SupabaseClient } from '@supabase/supabase-js'
import { createSupabaseClient, isSupabaseConfigured } from './supabase'
import { Profile } from '@/types/supabase'
import { formatAuthError, withRetry } from './format'

interface AuthResult {
  error: Error | null
  needsEmailConfirmation?: boolean
}

interface AuthContextType {
  user: User | null
  session: Session | null
  profile: Profile | null
  loading: boolean
  seeding: boolean
  authError: string | null
  signUp: (email: string, password: string, fullName?: string) => Promise<AuthResult>
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  seedDemoData: () => Promise<{ error: Error | null }>
  refreshProfile: () => Promise<void>
  retryAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const seededUsersRef = useRef<Set<string>>(new Set())
  const seedingInFlightRef = useRef<Promise<void> | null>(null)

  const supabase = useMemo<SupabaseClient | null>(() => {
    if (typeof window === 'undefined' && !isSupabaseConfigured()) {
      return null
    }
    try {
      return createSupabaseClient()
    } catch (err) {
      console.error('Supabase initialization error:', err)
      return null
    }
  }, [])

  const fetchProfile = useCallback(
    async (userId: string) => {
      if (!supabase) return null
      try {
        const data = await withRetry(async () => {
          const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .maybeSingle()

          if (error) throw error
          return data
        }, { retries: 1, delayMs: 400 })

        setProfile(data)
        return data
      } catch (error) {
        console.error('Error fetching profile:', error)
        setProfile(null)
        return null
      }
    },
    [supabase]
  )

  const ensureSeeded = useCallback(
    async (userId: string) => {
      if (!supabase) return
      if (seededUsersRef.current.has(userId)) return

      if (seedingInFlightRef.current) {
        await seedingInFlightRef.current
        return
      }

      const task = (async () => {
        setSeeding(true)
        try {
          const { count, error: countError } = await supabase
            .from('accounts')
            .select('id', { count: 'exact', head: true })
            .eq('user_id', userId)

          if (countError) {
            console.error('Error checking account count:', countError)
            return
          }

          if ((count ?? 0) === 0) {
            const { error: seedError } = await supabase.rpc('seed_new_user_demo_data')
            if (seedError) {
              console.error('Auto-seed error:', seedError)
            } else {
              await fetchProfile(userId)
            }
          }

          seededUsersRef.current.add(userId)
        } catch (err) {
          console.error('Failed during initial account seed check:', err)
        } finally {
          setSeeding(false)
          seedingInFlightRef.current = null
        }
      })()

      seedingInFlightRef.current = task
      await task
    },
    [supabase, fetchProfile]
  )

  const hydrateSession = useCallback(
    async (activeSession: Session | null) => {
      setSession(activeSession)
      const activeUser = activeSession?.user ?? null
      setUser(activeUser)

      if (activeUser) {
        await Promise.all([
          fetchProfile(activeUser.id),
          ensureSeeded(activeUser.id),
        ])
      } else {
        setProfile(null)
      }
    },
    [fetchProfile, ensureSeeded]
  )

  const initializeAuth = useCallback(async () => {
    if (!supabase) {
      setAuthError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    setLoading(true)
    setAuthError(null)
    try {
      const {
        data: { session: initialSession },
        error,
      } = await supabase.auth.getSession()

      if (error) throw error
      await hydrateSession(initialSession)
    } catch (err) {
      console.error('Auth initialization failed:', err)
      setAuthError(formatAuthError(err))
    } finally {
      setLoading(false)
    }
  }, [supabase, hydrateSession])

  useEffect(() => {
    let mounted = true

    if (!supabase) {
      setAuthError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    initializeAuth()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, nextSession) => {
      if (!mounted) return
      // Avoid duplicate work while initial getSession handles the first load
      if (event === 'INITIAL_SESSION') return

      try {
        setAuthError(null)
        await hydrateSession(nextSession)
      } catch (err) {
        console.error('Auth state change error:', err)
        if (mounted) setAuthError(formatAuthError(err))
      } finally {
        if (mounted) setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [supabase, initializeAuth, hydrateSession])

  const signUp = async (email: string, password: string, fullName?: string): Promise<AuthResult> => {
    if (!supabase) {
      return { error: new Error('Supabase is not configured. Please check environment variables.') }
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName?.trim(),
          },
        },
      })

      if (error) {
        return { error: new Error(formatAuthError(error)) }
      }

      if (data.session?.user) {
        await hydrateSession(data.session)
        return { error: null, needsEmailConfirmation: false }
      }

      return { error: null, needsEmailConfirmation: true }
    } catch (err) {
      return { error: new Error(formatAuthError(err)) }
    }
  }

  const signIn = async (email: string, password: string) => {
    if (!supabase) {
      return { error: new Error('Supabase is not configured. Please check environment variables.') }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        return { error: new Error(formatAuthError(error)) }
      }

      if (data.session?.user) {
        await hydrateSession(data.session)
      }

      return { error: null }
    } catch (err) {
      return { error: new Error(formatAuthError(err)) }
    }
  }

  const signOut = async () => {
    if (supabase) {
      try {
        await supabase.auth.signOut()
      } catch (err) {
        console.error('Sign out error:', err)
      }
    }
    if (user) {
      seededUsersRef.current.delete(user.id)
    }
    setUser(null)
    setSession(null)
    setProfile(null)
    setAuthError(null)
  }

  const seedDemoData = async () => {
    if (!supabase) return { error: new Error('Supabase is not configured.') }
    if (!user) return { error: new Error('Please sign in first to seed demo data.') }

    try {
      const { count, error: countError } = await supabase
        .from('accounts')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id)

      if (countError) {
        return { error: new Error(formatAuthError(countError)) }
      }

      if ((count ?? 0) > 0) {
        seededUsersRef.current.add(user.id)
        await fetchProfile(user.id)
        return { error: null }
      }

      setSeeding(true)
      const { data, error } = await supabase.rpc('seed_new_user_demo_data')
      if (error) return { error: new Error(formatAuthError(error)) }

      const result = Array.isArray(data) ? data[0] : data
      if (result && result.success === false) {
        return { error: new Error(result.message || 'Unable to seed demo data.') }
      }

      seededUsersRef.current.add(user.id)
      await fetchProfile(user.id)
      return { error: null }
    } catch (err) {
      return { error: new Error(formatAuthError(err)) }
    } finally {
      setSeeding(false)
    }
  }

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        seeding,
        authError,
        signUp,
        signIn,
        signOut,
        seedDemoData,
        refreshProfile,
        retryAuth: initializeAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    return {
      user: null,
      session: null,
      profile: null,
      loading: true,
      seeding: false,
      authError: null,
      signUp: async () => ({ error: null }),
      signIn: async () => ({ error: null }),
      signOut: async () => {},
      seedDemoData: async () => ({ error: null }),
      refreshProfile: async () => {},
      retryAuth: async () => {},
    } as AuthContextType
  }
  return context
}