import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

const REQUEST_TIMEOUT_MS = 12000

// Cached browser singleton to prevent duplicate clients and infinite useEffect loops
let browserClient: SupabaseClient | null = null

/**
 * Fetch wrapper with explicit timeout so slow/strict mobile networks
 * (e.g., Airtel, high-latency LTE) fail cleanly with a retryable error
 * instead of hanging forever.
 */
async function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  if (typeof AbortController === 'undefined') {
    return fetch(input, init)
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  // Forward caller abort signal if present
  const externalSignal = init?.signal
  const onExternalAbort = () => controller.abort()
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timeoutId)
      controller.abort()
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true })
    }
  }

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal,
    })
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError' && !externalSignal?.aborted) {
      throw new Error('Request timed out. Please check your network connection and try again.')
    }
    throw err
  } finally {
    clearTimeout(timeoutId)
    externalSignal?.removeEventListener('abort', onExternalAbort)
  }
}

// In-memory fallback for iOS Safari Private Browsing or blocked cookies/localStorage
const memoryStorage = new Map<string, string>()

function safeStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const key = '__boa_storage_test__'
    window.localStorage.setItem(key, '1')
    window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export const safeStorage = {
  getItem(key: string): string | null {
    if (typeof window === 'undefined') return null
    try {
      if (safeStorageAvailable()) {
        return window.localStorage.getItem(key)
      }
    } catch {
      // Fall through to memory storage
    }
    return memoryStorage.get(key) ?? null
  },
  setItem(key: string, value: string): void {
    if (typeof window === 'undefined') return
    try {
      if (safeStorageAvailable()) {
        window.localStorage.setItem(key, value)
        return
      }
    } catch {
      // Fall through to memory storage
    }
    memoryStorage.set(key, value)
  },
  removeItem(key: string): void {
    if (typeof window === 'undefined') return
    try {
      if (safeStorageAvailable()) {
        window.localStorage.removeItem(key)
        return
      }
    } catch {
      // Fall through to memory storage
    }
    memoryStorage.delete(key)
  },
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export function createSupabaseClient(): SupabaseClient {
  if (typeof window !== 'undefined' && browserClient) {
    return browserClient
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables. Please check .env.local')
  }

  const client = createBrowserClient(supabaseUrl, supabaseAnonKey, {
    global: {
      fetch: fetchWithTimeout,
    },
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  })

  if (typeof window !== 'undefined') {
    browserClient = client
  }

  return client
}