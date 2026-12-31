"use client"

import { useState, useEffect, useCallback } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { Account, Transaction, Card, Contact } from '@/types/supabase'

// Mock data fallback for development
const MOCK_ACCOUNTS: Account[] = [
  { id: 'acc-1', user_id: '', name: 'Advantage Plus Banking', type: 'checking', account_number_last4: '4821', balance: 4850.00, credit_limit: null, created_at: '', updated_at: '' },
  { id: 'acc-2', user_id: '', name: 'Advantage Savings', type: 'savings', account_number_last4: '9014', balance: 12400.00, credit_limit: null, created_at: '', updated_at: '' },
  { id: 'acc-3', user_id: '', name: 'Customized Cash Rewards', type: 'credit', account_number_last4: '3319', balance: 620.00, credit_limit: 5000.00, created_at: '', updated_at: '' },
]

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', account_id: 'acc-1', user_id: '', title: 'Whole Foods Market', category: 'groceries', amount: -67.43, status: 'completed', memo: null, created_at: '2024-12-31' },
  { id: 'tx-2', account_id: 'acc-1', user_id: '', title: 'Netflix', category: 'entertainment', amount: -15.99, status: 'completed', memo: null, created_at: '2024-12-30' },
  { id: 'tx-3', account_id: 'acc-1', user_id: '', title: 'Direct Deposit', category: 'income', amount: 3200.00, status: 'completed', memo: 'Salary', created_at: '2024-12-29' },
  { id: 'tx-4', account_id: 'acc-1', user_id: '', title: 'Shell Gas Station', category: 'transportation', amount: -48.20, status: 'completed', memo: null, created_at: '2024-12-28' },
  { id: 'tx-5', account_id: 'acc-1', user_id: '', title: 'Starbucks', category: 'dining', amount: -6.50, status: 'completed', memo: null, created_at: '2024-12-27' },
  { id: 'tx-6', account_id: 'acc-1', user_id: '', title: 'Amazon', category: 'shopping', amount: -89.99, status: 'completed', memo: null, created_at: '2024-12-26' },
  { id: 'tx-7', account_id: 'acc-1', user_id: '', title: 'Payroll', category: 'income', amount: 3200.00, status: 'completed', memo: '', created_at: '2024-12-24' },
]

const MOCK_CARDS: Card[] = [
  { id: 'card-1', account_id: 'acc-1', user_id: '', card_type: 'debit', last4: '4821', expiry: '12/28', is_locked: false, allow_international: true, allow_online: true, daily_limit: 1000, created_at: '', updated_at: '' },
  { id: 'card-2', account_id: 'acc-3', user_id: '', card_type: 'credit', last4: '3319', expiry: '06/27', is_locked: false, allow_international: false, allow_online: true, daily_limit: 2500, created_at: '', updated_at: '' },
]

const MOCK_CONTACTS: Contact[] = [
  { id: 'c-1', user_id: '', name: 'Sarah Chen', handle_or_email: 'sarah.chen@email.com', bank_name: 'Chase Bank', created_at: '' },
  { id: 'c-2', user_id: '', name: 'Marcus Johnson', handle_or_email: 'marcus.j@venmo', bank_name: 'Venmo', created_at: '' },
  { id: 'c-3', user_id: '', name: 'Elena Rodriguez', handle_or_email: 'elena.rodriguez@chase.com', bank_name: 'Chase Bank', created_at: '' },
]

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>(MOCK_ACCOUNTS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createSupabaseClient()

  const fetchAccounts = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('accounts')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) throw error
      if (data && data.length > 0) {
        setAccounts(data)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch accounts'
      setError(message)
      console.error('Error fetching accounts:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchAccounts()
  }, [fetchAccounts])

  return { accounts, loading, error, refetch: fetchAccounts }
}

export function useTransactions(accountId?: string) {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createSupabaseClient()

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true)
      let query = supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (accountId) {
        query = query.eq('account_id', accountId)
      }

      const { data, error } = await query

      if (error) throw error
      if (data && data.length > 0) {
        setTransactions(data)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch transactions'
      setError(message)
      console.error('Error fetching transactions:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, accountId])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  return { transactions, loading, error, refetch: fetchTransactions }
}

export function useCards() {
  const [cards, setCards] = useState<Card[]>(MOCK_CARDS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createSupabaseClient()

  const fetchCards = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('cards')
        .select('*, accounts(*)')
        .order('created_at', { ascending: true })

      if (error) throw error
      if (data && data.length > 0) {
        setCards(data)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch cards'
      setError(message)
      console.error('Error fetching cards:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  const updateCard = async (cardId: string, updates: Partial<Card>) => {
    try {
      const { error } = await supabase
        .from('cards')
        .update(updates)
        .eq('id', cardId)

      if (error) throw error

      setCards(prev => prev.map(c => c.id === cardId ? { ...c, ...updates } : c))
      return { error: null }
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('Failed to update card') }
    }
  }

  useEffect(() => {
    fetchCards()
  }, [fetchCards])

  return { cards, loading, error, refetch: fetchCards, updateCard }
}

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const supabase = createSupabaseClient()

  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('name', { ascending: true })

      if (error) throw error
      if (data && data.length > 0) {
        setContacts(data)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch contacts'
      setError(message)
      console.error('Error fetching contacts:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  return { contacts, loading, error, refetch: fetchContacts }
}