"use client"

import { useState, useEffect, useCallback, useMemo } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'
import { Account, Transaction, Card, Contact } from '@/types/supabase'
import { withRetry, formatAuthError } from '@/lib/format'

function getClientSafe() {
  try {
    return createSupabaseClient()
  } catch {
    return null
  }
}

export function useAccounts() {
  const { user, loading: authLoading, seeding } = useAuth()
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = useMemo(() => getClientSafe(), [])

  const fetchAccounts = useCallback(async () => {
    if (authLoading || seeding) return
    if (!user) {
      setAccounts([])
      setError(null)
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await withRetry(async () => {
        const { data, error } = await supabase
          .from('accounts')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: true })

        if (error) throw error
        return data ?? []
      })

      setAccounts(data)
    } catch (err) {
      setError(formatAuthError(err))
      setAccounts([])
      console.error('Error fetching accounts:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, user, authLoading, seeding])

  useEffect(() => {
    fetchAccounts()
  }, [fetchAccounts])

  return { accounts, loading: authLoading || seeding || loading, error, refetch: fetchAccounts }
}

export function useTransactions(accountId?: string) {
  const { user, loading: authLoading, seeding } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = useMemo(() => getClientSafe(), [])

  const fetchTransactions = useCallback(async () => {
    if (authLoading || seeding) return
    if (!user) {
      setTransactions([])
      setError(null)
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await withRetry(async () => {
        let query = supabase
          .from('transactions')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(50)

        if (accountId) {
          query = query.eq('account_id', accountId)
        }

        const { data, error } = await query
        if (error) throw error
        return data ?? []
      })

      setTransactions(data)
    } catch (err) {
      setError(formatAuthError(err))
      setTransactions([])
      console.error('Error fetching transactions:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, user, authLoading, seeding, accountId])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  return { transactions, loading: authLoading || seeding || loading, error, refetch: fetchTransactions }
}

export function useCards() {
  const { user, loading: authLoading, seeding } = useAuth()
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = useMemo(() => getClientSafe(), [])

  const fetchCards = useCallback(async () => {
    if (authLoading || seeding) return
    if (!user) {
      setCards([])
      setError(null)
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await withRetry(async () => {
        const { data, error } = await supabase
          .from('cards')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: true })

        if (error) throw error
        return data ?? []
      })

      setCards(data)
    } catch (err) {
      setError(formatAuthError(err))
      setCards([])
      console.error('Error fetching cards:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, user, authLoading, seeding])

  const updateCard = useCallback(
    async (cardId: string, updates: Partial<Card>) => {
      if (!supabase || !user) {
        return { error: new Error('Not authenticated') }
      }
      try {
        const { error } = await supabase
          .from('cards')
          .update(updates)
          .eq('id', cardId)
          .eq('user_id', user.id)

        if (error) throw error

        setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, ...updates } : c)))
        return { error: null }
      } catch (err) {
        return { error: new Error(formatAuthError(err)) }
      }
    },
    [supabase, user]
  )

  useEffect(() => {
    fetchCards()
  }, [fetchCards])

  return { cards, loading: authLoading || seeding || loading, error, refetch: fetchCards, updateCard }
}

export function useContacts() {
  const { user, loading: authLoading, seeding } = useAuth()
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = useMemo(() => getClientSafe(), [])

  const fetchContacts = useCallback(async () => {
    if (authLoading || seeding) return
    if (!user) {
      setContacts([])
      setError(null)
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Supabase is not configured. Check environment variables.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const data = await withRetry(async () => {
        const { data, error } = await supabase
          .from('contacts')
          .select('*')
          .eq('user_id', user.id)
          .order('name', { ascending: true })

        if (error) throw error
        return data ?? []
      })

      setContacts(data)
    } catch (err) {
      setError(formatAuthError(err))
      setContacts([])
      console.error('Error fetching contacts:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, user, authLoading, seeding])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  return { contacts, loading: authLoading || seeding || loading, error, refetch: fetchContacts }
}