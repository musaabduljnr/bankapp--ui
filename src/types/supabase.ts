// TypeScript types matching the Supabase database schema
// Generated to match supabase/schema.sql

export type AccountType = 'checking' | 'savings' | 'credit'
export type CardType = 'debit' | 'credit'
export type TransactionCategory =
  | 'income'
  | 'transfer'
  | 'deposit'
  | 'bills'
  | 'shopping'
  | 'food'
  | 'transportation'
  | 'entertainment'
  | 'dining'
  | 'groceries'
export type TransactionStatus = 'completed' | 'pending'

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Account {
  id: string
  user_id: string
  name: string
  type: AccountType
  account_number_last4: string
  balance: number
  credit_limit: number | null
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: string
  account_id: string
  user_id: string
  title: string
  category: TransactionCategory
  amount: number // positive for credits, negative for debits
  status: TransactionStatus
  memo: string | null
  created_at: string
}

export interface Card {
  id: string
  account_id: string
  user_id: string
  card_type: CardType
  last4: string
  expiry: string
  is_locked: boolean
  allow_international: boolean
  allow_online: boolean
  daily_limit: number
  created_at: string
  updated_at: string
}

export interface Contact {
  id: string
  user_id: string
  name: string
  handle_or_email: string
  bank_name: string | null
  created_at: string
}

// RPC Response Types
export interface TransferResult {
  success: boolean
  message: string
  from_balance: number | null
  to_balance: number | null
  transaction_id: string | null
}

export interface P2PResult {
  success: boolean
  message: string
  from_balance: number | null
  transaction_id: string | null
}

export interface DepositResult {
  success: boolean
  message: string
  new_balance: number | null
  transaction_id: string | null
}

export interface SeedResult {
  success: boolean
  message: string
}