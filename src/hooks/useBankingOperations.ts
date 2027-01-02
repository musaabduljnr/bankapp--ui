"use client"

import { useCallback, useMemo } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { TransferResult, P2PResult, DepositResult, SeedResult } from '@/types/supabase'
import { formatAuthError } from '@/lib/format'

function getClientSafe() {
  try {
    return createSupabaseClient()
  } catch {
    return null
  }
}

export function useTransferBetweenAccounts() {
  const supabase = useMemo(() => getClientSafe(), [])

  const transfer = useCallback(async (
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    memo?: string
  ): Promise<TransferResult> => {
    if (!supabase) {
      return { success: false, message: 'App is not connected to Supabase.', from_balance: null, to_balance: null, transaction_id: null }
    }

    try {
      const { data, error } = await supabase.rpc('transfer_between_accounts', {
        p_from_account_id: fromAccountId,
        p_to_account_id: toAccountId,
        p_amount: amount,
        p_memo: memo || null,
      })

      if (error) {
        return { success: false, message: formatAuthError(error), from_balance: null, to_balance: null, transaction_id: null }
      }

      const row = Array.isArray(data) ? data[0] : data
      if (!row) {
        return { success: false, message: 'Unexpected empty response from transfer service.', from_balance: null, to_balance: null, transaction_id: null }
      }

      return row as TransferResult
    } catch (err) {
      return { success: false, message: formatAuthError(err), from_balance: null, to_balance: null, transaction_id: null }
    }
  }, [supabase])

  return { transfer }
}

export function useSendP2PPayment() {
  const supabase = useMemo(() => getClientSafe(), [])

  const sendPayment = useCallback(async (
    fromAccountId: string,
    recipientName: string,
    amount: number,
    memo?: string
  ): Promise<P2PResult> => {
    if (!supabase) {
      return { success: false, message: 'App is not connected to Supabase.', from_balance: null, transaction_id: null }
    }

    try {
      const { data, error } = await supabase.rpc('send_p2p_payment', {
        p_from_account_id: fromAccountId,
        p_recipient_name: recipientName,
        p_amount: amount,
        p_memo: memo || null,
      })

      if (error) {
        return { success: false, message: formatAuthError(error), from_balance: null, transaction_id: null }
      }

      const row = Array.isArray(data) ? data[0] : data
      if (!row) {
        return { success: false, message: 'Unexpected empty response from payment service.', from_balance: null, transaction_id: null }
      }

      return row as P2PResult
    } catch (err) {
      return { success: false, message: formatAuthError(err), from_balance: null, transaction_id: null }
    }
  }, [supabase])

  return { sendPayment }
}

export function useSubmitCheckDeposit() {
  const supabase = useMemo(() => getClientSafe(), [])

  const deposit = useCallback(async (
    toAccountId: string,
    amount: number,
    checkNote?: string
  ): Promise<DepositResult> => {
    if (!supabase) {
      return { success: false, message: 'App is not connected to Supabase.', new_balance: null, transaction_id: null }
    }

    try {
      const { data, error } = await supabase.rpc('submit_check_deposit', {
        p_to_account_id: toAccountId,
        p_amount: amount,
        p_check_note: checkNote || null,
      })

      if (error) {
        return { success: false, message: formatAuthError(error), new_balance: null, transaction_id: null }
      }

      const row = Array.isArray(data) ? data[0] : data
      if (!row) {
        return { success: false, message: 'Unexpected empty response from deposit service.', new_balance: null, transaction_id: null }
      }

      return row as DepositResult
    } catch (err) {
      return { success: false, message: formatAuthError(err), new_balance: null, transaction_id: null }
    }
  }, [supabase])

  return { deposit }
}

export function useSeedDemoData() {
  const supabase = useMemo(() => getClientSafe(), [])

  const seed = useCallback(async (): Promise<SeedResult> => {
    if (!supabase) {
      return { success: false, message: 'App is not connected to Supabase.' }
    }

    try {
      const { data, error } = await supabase.rpc('seed_new_user_demo_data')

      if (error) {
        return { success: false, message: formatAuthError(error) }
      }

      const row = Array.isArray(data) ? data[0] : data
      if (!row) {
        return { success: false, message: 'Unexpected empty response while seeding data.' }
      }

      return row as SeedResult
    } catch (err) {
      return { success: false, message: formatAuthError(err) }
    }
  }, [supabase])

  return { seed }
}