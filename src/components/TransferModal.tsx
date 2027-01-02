"use client"

import { useState, useEffect } from "react"
import { X, CheckCircle2, ArrowLeft, AlertCircle } from "lucide-react"
import { Account, Contact } from "@/types/supabase"
import { formatCurrency } from "@/lib/format"

interface TransferModalProps {
  open: boolean
  mode: "between" | "p2p"
  fromAccount?: Account
  toAccount?: Account
  toContact?: Contact
  amount: number
  memo?: string
  submitting: boolean
  error: string | null
  onClose: () => void
  onConfirm: () => Promise<boolean>
}

export default function TransferModal({
  open,
  mode,
  fromAccount,
  toAccount,
  toContact,
  amount,
  memo,
  submitting,
  error,
  onClose,
  onConfirm,
}: TransferModalProps) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!open) {
      setDone(false)
    }
  }, [open])

  if (!open || !fromAccount) return null

  const recipientLabel =
    mode === "between"
      ? toAccount
        ? `${toAccount.name} •••• ${toAccount.account_number_last4}`
        : "Selected account"
      : toContact?.name ?? "Selected contact"

  const handleConfirm = async () => {
    const ok = await onConfirm()
    if (ok) {
      setDone(true)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/40 glass-blur-sm"
        onClick={submitting ? undefined : onClose}
      />
      <div className="relative w-full max-w-[430px] mx-auto bg-white rounded-t-[32px] p-5 pb-8 shadow-device safe-area-bottom">
        {!done ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="w-8 h-8 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors disabled:opacity-50"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <h2 className="text-lg font-bold text-[#0A0D14]">
                Review {mode === "between" ? "Transfer" : "Payment"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="w-8 h-8 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors disabled:opacity-50"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F5F7FA] rounded-2xl p-4 space-y-3 mb-5">
              <div className="flex justify-between items-center gap-3">
                <span className="text-sm text-[#64748B]">From</span>
                <span className="text-sm font-medium text-[#0A0D14] text-right">
                  {fromAccount.name} •••• {fromAccount.account_number_last4}
                </span>
              </div>
              <div className="flex justify-between items-center gap-3">
                <span className="text-sm text-[#64748B]">To</span>
                <span className="text-sm font-medium text-[#0A0D14] text-right">
                  {recipientLabel}
                </span>
              </div>
              {memo ? (
                <div className="flex justify-between items-center gap-3">
                  <span className="text-sm text-[#64748B]">Memo</span>
                  <span className="text-sm font-medium text-[#0A0D14] text-right truncate max-w-[200px]">
                    {memo}
                  </span>
                </div>
              ) : null}
              <div className="flex justify-between items-center pt-3 border-t border-[#EEF0F3]">
                <span className="text-sm text-[#64748B]">Amount</span>
                <span className="text-base font-bold text-[#0A0D14] tabular-nums">
                  -${formatCurrency(amount)}
                </span>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 mb-4 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#E53935] text-sm">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleConfirm}
              disabled={submitting}
              className="w-full px-4 py-3.5 rounded-2xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm active:scale-[0.98] transition-all disabled:opacity-60"
            >
              {submitting ? "Processing..." : "Confirm Transfer"}
            </button>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full bg-[#00A86B]/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-[#00A86B]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0D14] mb-2">
              {mode === "between" ? "Transfer Complete" : "Payment Sent"}
            </h3>
            <p className="text-[#64748B] mb-6">
              ${formatCurrency(amount)} sent successfully.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full px-4 py-3.5 rounded-2xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm active:scale-[0.98] transition-all"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
