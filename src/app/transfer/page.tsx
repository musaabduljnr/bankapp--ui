"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import TransferModal from "@/components/TransferModal"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAccounts, useContacts, useTransactions } from "@/hooks/useDashboard"
import { useTransferBetweenAccounts, useSendP2PPayment } from "@/hooks/useBankingOperations"
import {
  formatCategoryLabel,
  formatCurrency,
  formatTransactionDate,
  getCategoryIcon,
} from "@/lib/format"
import { ArrowLeft, Send, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react"

export default function TransferPage() {
  return (
    <ProtectedRoute>
      <TransferContent />
    </ProtectedRoute>
  )
}

function TransferContent() {
  const { accounts, loading: accountsLoading, error: accountsError, refetch: refetchAccounts } = useAccounts()
  const { contacts, loading: contactsLoading, error: contactsError, refetch: refetchContacts } = useContacts()
  const { transactions, loading: txLoading, refetch: refetchTransactions } = useTransactions()
  const { transfer } = useTransferBetweenAccounts()
  const { sendPayment } = useSendP2PPayment()

  const [mode, setMode] = useState<"between" | "p2p">("between")
  const [fromId, setFromId] = useState("")
  const [toId, setToId] = useState("")
  const [amountInput, setAmountInput] = useState("")
  const [memo, setMemo] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const sourceAccounts = accounts.filter((a) => a.type !== "credit")

  useEffect(() => {
    if (sourceAccounts.length > 0 && !sourceAccounts.some((a) => a.id === fromId)) {
      setFromId(sourceAccounts[0].id)
    }
  }, [sourceAccounts, fromId])

  const destinationAccounts = accounts.filter((a) => a.id !== fromId)

  useEffect(() => {
    if (mode === "between") {
      if (destinationAccounts.length > 0 && !destinationAccounts.some((a) => a.id === toId)) {
        setToId(destinationAccounts[0].id)
      } else if (destinationAccounts.length === 0) {
        setToId("")
      }
    } else {
      if (contacts.length > 0 && !contacts.some((c) => c.id === toId)) {
        setToId(contacts[0].id)
      } else if (contacts.length === 0) {
        setToId("")
      }
    }
  }, [mode, destinationAccounts, contacts, toId])

  const fromAccount = sourceAccounts.find((a) => a.id === fromId)
  const toAccount = mode === "between" ? destinationAccounts.find((a) => a.id === toId) : undefined
  const toContact = mode === "p2p" ? contacts.find((c) => c.id === toId) : undefined

  const amount = parseFloat(amountInput)
  const hasRecipient = mode === "between" ? Boolean(toAccount) : Boolean(toContact)
  const canContinue =
    !Number.isNaN(amount) &&
    amount > 0 &&
    Boolean(fromAccount) &&
    hasRecipient &&
    amount <= Number(fromAccount?.balance ?? 0)

  const handleOpenReview = () => {
    if (!canContinue) return
    setSubmitError(null)
    setModalOpen(true)
  }

  const handleConfirmTransfer = async (): Promise<boolean> => {
    if (!fromAccount || !hasRecipient) return false
    setSubmitting(true)
    setSubmitError(null)
    try {
      const result =
        mode === "between" && toAccount
          ? await transfer(fromAccount.id, toAccount.id, amount, memo.trim() || undefined)
          : toContact
            ? await sendPayment(fromAccount.id, toContact.name, amount, memo.trim() || undefined)
            : { success: false, message: "Please select a recipient." }

      if (!result.success) {
        setSubmitError(result.message || "Transfer failed. Please try again.")
        return false
      }

      await Promise.all([refetchAccounts(), refetchTransactions()])
      setAmountInput("")
      setMemo("")
      setSuccessMsg(result.message || "Transfer completed successfully.")
      setTimeout(() => setSuccessMsg(null), 4000)
      return true
    } finally {
      setSubmitting(false)
    }
  }

  const loadingData = accountsLoading || (mode === "p2p" && contactsLoading)
  const dataError = accountsError || (mode === "p2p" ? contactsError : null)

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col">
        <header className="px-5 pt-5 pb-4 bg-white border-b border-[#EEF0F3]">
          <div className="grid grid-cols-[40px_1fr_40px] items-center">
            <Link
              href="/dashboard"
              className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors tap-active"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">
              Pay & Transfer
            </h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          {dataError && (
            <div className="mb-5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#E53935]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Unable to load transfer options</p>
                  <p className="text-xs text-[#991B1B] mt-0.5">{dataError}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    refetchAccounts()
                    refetchContacts()
                  }}
                  className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0A0D14] border border-[#FECACA] tap-active"
                >
                  <RefreshCw size={12} />
                  Retry
                </button>
              </div>
            </div>
          )}

          <div className="mb-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode("between")}
              className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                mode === "between"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Between Accounts
            </button>
            <button
              type="button"
              onClick={() => setMode("p2p")}
              className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                mode === "p2p"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Send to Contact
            </button>
          </div>

          {loadingData ? (
            <div className="space-y-4">
              <div className="h-14 rounded-xl skeleton" />
              <div className="h-14 rounded-xl skeleton" />
              <div className="h-14 rounded-xl skeleton" />
              <div className="h-14 rounded-2xl skeleton mt-6" />
            </div>
          ) : sourceAccounts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#EEF0F3] p-6 text-center text-[#64748B]">
              <p className="text-sm font-semibold text-[#0A0D14]">No eligible accounts found</p>
              <p className="text-xs mt-1">
                Return to your dashboard to initialize your checking and savings accounts.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-2">
                    From Account
                  </label>
                  <select
                    value={fromId}
                    onChange={(e) => setFromId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  >
                    {sourceAccounts.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} •••• {a.account_number_last4} (${formatCurrency(Number(a.balance ?? 0))})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-2">
                    To {mode === "between" ? "Account" : "Contact"}
                  </label>
                  {mode === "between" && destinationAccounts.length === 0 ? (
                    <p className="text-xs text-[#64748B] p-3 bg-white border border-[#EEF0F3] rounded-xl">
                      No other accounts available for transfer.
                    </p>
                  ) : mode === "p2p" && contacts.length === 0 ? (
                    <p className="text-xs text-[#64748B] p-3 bg-white border border-[#EEF0F3] rounded-xl">
                      No contacts saved yet.
                    </p>
                  ) : (
                    <select
                      value={toId}
                      onChange={(e) => setToId(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                    >
                      {mode === "between"
                        ? destinationAccounts.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name} •••• {a.account_number_last4}
                            </option>
                          ))
                        : contacts.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({c.handle_or_email})
                            </option>
                          ))}
                    </select>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-2">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0A0D14] font-medium">
                      $
                    </span>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-9 pr-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                    />
                  </div>
                  {amountInput && !Number.isNaN(amount) && amount > Number(fromAccount?.balance ?? 0) && (
                    <p className="text-[11px] text-[#E53935] mt-1">
                      Insufficient balance in selected account.
                    </p>
                  )}
                  {amountInput && (Number.isNaN(amount) || amount <= 0) && (
                    <p className="text-[11px] text-[#E53935] mt-1">
                      Please enter a valid amount greater than $0.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-2">
                    Memo (optional)
                  </label>
                  <input
                    type="text"
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="e.g. Rent payment"
                    className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  />
                </div>

                {fromAccount && (
                  <div className="bg-[#F5F7FA] rounded-xl p-3 border border-[#EEF0F3]">
                    <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1">
                      Available Balance
                    </p>
                    <p className="text-sm font-bold text-[#0A0D14] tabular-nums">
                      ${formatCurrency(Number(fromAccount.balance ?? 0))}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleOpenReview}
                  disabled={!canContinue}
                  className={`w-full px-4 py-4 rounded-2xl text-base font-semibold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 ${
                    canContinue
                      ? "bg-[#E53935] text-white hover:bg-[#C62828] shadow-md"
                      : "bg-[#EEF0F3] text-[#64748B]"
                  }`}
                >
                  Continue <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          <div className="mt-8">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-3">Recent Activity</h2>
            {txLoading ? (
              <div className="space-y-3">
                <div className="h-14 rounded-xl skeleton" />
                <div className="h-14 rounded-xl skeleton" />
              </div>
            ) : transactions.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-white border border-[#EEF0F3] text-xs text-[#64748B]">
                No transactions yet.
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.slice(0, 5).map((tx) => {
                  const txAmount = Number(tx.amount ?? 0)
                  const isCredit = txAmount >= 0
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#EEF0F3] gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-lg">
                          {getCategoryIcon(tx.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#0A0D14] truncate">{tx.title}</p>
                          <p className="text-[12px] text-[#64748B] truncate">
                            {formatCategoryLabel(tx.category)} • {formatTransactionDate(tx.created_at)}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-bold text-sm tabular-nums shrink-0 ${
                          isCredit ? "text-[#00A86B]" : "text-[#0A0D14]"
                        }`}
                      >
                        {isCredit ? "+" : "-"}${formatCurrency(Math.abs(txAmount))}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </main>
        <BottomNav />
      </div>

      <TransferModal
        open={modalOpen}
        mode={mode}
        fromAccount={fromAccount}
        toAccount={toAccount}
        toContact={toContact}
        amount={Number.isNaN(amount) ? 0 : amount}
        memo={memo}
        submitting={submitting}
        error={submitError}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmTransfer}
      />

      {successMsg && (
        <div className="fixed bottom-24 left-0 right-0 z-[70] px-5 pointer-events-none">
          <div className="mx-auto max-w-[430px] flex items-center gap-3 bg-[#00A86B] text-white px-4 py-3 rounded-2xl shadow-card pointer-events-auto">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="font-medium text-sm">{successMsg}</span>
          </div>
        </div>
      )}
    </div>
  )
}
