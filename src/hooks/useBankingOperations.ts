"use client"

import { useCallback } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { TransferResult, P2PResult, DepositResult, SeedResult } from '@/types/supabase'

export function useTransferBetweenAccounts() {
  const supabase = createSupabaseClient()

  const transfer = useCallback(async (
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    memo?: string
  ): Promise<TransferResult> => {
    const { data, error } = await supabase.rpc('transfer_between_accounts', {
      p_from_account_id: fromAccountId,
      p_to_account_id: toAccountId,
      p_amount: amount,
      p_memo: memo || null,
    })

    if (error) {
      return { success: false, message: error.message, from_balance: null, to_balance: null, transaction_id: null }
    }

    return data[0] as TransferResult
  }, [supabase])

  return { transfer }
}

export function useSendP2PPayment() {
  const supabase = createSupabaseClient()

  const sendPayment = useCallback(async (
    fromAccountId: string,
    recipientName: string,
    amount: number,
    memo?: string
  ): Promise<P2PResult> => {
    const { data, error } = await supabase.rpc('send_p2p_payment', {
      p_from_account_id: fromAccountId,
      p_recipient_name: recipientName,
      p_amount: amount,
      p_memo: memo || null,
    })

    if (error) {
      return { success: false, message: error.message, from_balance: null, transaction_id: null }
    }

    return data[0] as P2PResult
  }, [supabase])

  return { sendPayment }
}

export function useSubmitCheckDeposit() {
  const supabase = createSupabaseClient()

  const deposit = useCallback(async (
    toAccountId: string,
    amount: number,
    checkNote?: string
  ): Promise<DepositResult> => {
    const { data, error } = await supabase.rpc('submit_check_deposit', {
      p_to_account_id: toAccountId,
      p_amount: amount,
      p_check_note: checkNote || null,
    })

    if (error) {
      return { success: false, message: error.message, new_balance: null, transaction_id: null }
    }

    return data[0] as DepositResult
  }, [supabase])

  return { deposit }
}

export function useSeedDemoData() {
  const supabase = createSupabaseClient()

  const seed = useCallback(async (): Promise<SeedResult> => {
    const { data, error } = await supabase.rpc('seed_new_user_demo_data')

    if (error) {
      return { success: false, message: error.message }
    }

    return data[0] as SeedResult
  }, [supabase])

  return { seed }
}