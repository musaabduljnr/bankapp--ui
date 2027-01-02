"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAccounts } from "@/hooks/useDashboard"
import { useSubmitCheckDeposit } from "@/hooks/useBankingOperations"
import { formatCurrency } from "@/lib/format"
import { CheckCircle2, ArrowLeft, Camera, AlertCircle, RefreshCw } from "lucide-react"

export default function DepositPage() {
  return (
    <ProtectedRoute>
      <DepositContent />
    </ProtectedRoute>
  )
}

function DepositContent() {
  const { accounts, loading, error, refetch } = useAccounts()
  const { deposit } = useSubmitCheckDeposit()

  const depositAccounts = accounts.filter((a) => a.type !== "credit")

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [accountId, setAccountId] = useState("")
  const [amount, setAmount] = useState("")
  const [frontCaptured, setFrontCaptured] = useState(false)
  const [backCaptured, setBackCaptured] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    if (depositAccounts.length > 0 && !depositAccounts.some((a) => a.id === accountId)) {
      setAccountId(depositAccounts[0].id)
    }
  }, [depositAccounts, accountId])

  const account = depositAccounts.find((a) => a.id === accountId)
  const amountNum = parseFloat(amount)
  const isAmountValid = !Number.isNaN(amountNum) && amountNum > 0

  const handleSubmitDeposit = async () => {
    if (!account || !isAmountValid) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const result = await deposit(account.id, amountNum, "Mobile check deposit")
      if (!result.success) {
        setSubmitError(result.message || "Deposit failed. Please try again.")
        return
      }
      await refetch()
      setStep(4)
    } finally {
      setSubmitting(false)
    }
  }

  const resetFlow = () => {
    setStep(1)
    setAmount("")
    setFrontCaptured(false)
    setBackCaptured(false)
    setSubmitError(null)
  }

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
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Deposit</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          {error && (
            <div className="mb-5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#E53935]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Failed to load accounts</p>
                  <p className="text-xs text-[#991B1B] mt-0.5">{error}</p>
                </div>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0A0D14] border border-[#FECACA] tap-active"
                >
                  <RefreshCw size={12} />
                  Retry
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div className="space-y-3">
              <div className="h-20 rounded-2xl skeleton" />
              <div className="h-20 rounded-2xl skeleton" />
              <div className="h-14 rounded-2xl skeleton mt-6" />
            </div>
          ) : depositAccounts.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#EEF0F3] p-6 text-center text-[#64748B]">
              <p className="text-sm font-semibold text-[#0A0D14]">No deposit accounts found</p>
              <p className="text-xs mt-1">
                Go to your dashboard to initialize checking and savings accounts first.
              </p>
            </div>
          ) : (
            <>
              {step === 1 && (
                <>
                  <h2 className="text-sm font-bold text-[#0A0D14] mb-4">Choose Account</h2>
                  <div className="space-y-3">
                    {depositAccounts.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setAccountId(a.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                          accountId === a.id
                            ? "bg-[#E6F9F1]/40 border-[#0A0D14] shadow-sm"
                            : "bg-white border-[#EEF0F3]"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-[#0A0D14]">{a.name}</p>
                          <p className="text-[12px] text-[#64748B]">
                            •••• {a.account_number_last4}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-[#0A0D14] tabular-nums">
                            ${formatCurrency(Number(a.balance ?? 0))}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h2 className="text-sm font-bold text-[#0A0D14] mb-3 px-1">
                      Enter Check Amount
                    </h2>
                    <div className="relative">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0A0D14] font-medium text-lg">
                        $
                      </span>
                      <input
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min="0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-10 pr-4 py-4 bg-[#F5F7FA] border border-[#EEF0F3] rounded-2xl text-xl focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                      />
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={!isAmountValid || !account}
                      className={`w-full px-4 py-4 rounded-2xl text-base font-semibold transition-all active:scale-[0.98] disabled:opacity-50 ${
                        isAmountValid && account
                          ? "bg-[#E53935] text-white hover:bg-[#C62828] shadow-md"
                          : "bg-[#EEF0F3] text-[#64748B]"
                      }`}
                    >
                      Continue
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-sm font-bold text-[#0A0D14] mb-2">Capture Check</h2>
                  <p className="text-[13px] text-[#64748B] mb-6">
                    Tap to capture clear photos of the front and back of your check.
                  </p>

                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setFrontCaptured((p) => !p)}
                      className={`w-full h-40 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                        frontCaptured
                          ? "border-[#00A86B] bg-[#E6F9F1] text-[#00A86B]"
                          : "border-[#EEF0F3] bg-white text-[#64748B] hover:border-[#0A0D14]"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center">
                        <Camera className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium inline-flex items-center gap-1.5">
                        {frontCaptured ? "Front Captured" : "Capture Front of Check"}
                        {frontCaptured && <CheckCircle2 className="w-4 h-4" />}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBackCaptured((p) => !p)}
                      className={`w-full h-40 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                        backCaptured
                          ? "border-[#00A86B] bg-[#E6F9F1] text-[#00A86B]"
                          : "border-[#EEF0F3] bg-white text-[#64748B] hover:border-[#0A0D14]"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center">
                        <Camera className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium inline-flex items-center gap-1.5">
                        {backCaptured ? "Back Captured" : "Capture Back of Check"}
                        {backCaptured && <CheckCircle2 className="w-4 h-4" />}
                      </span>
                    </button>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-4 rounded-2xl text-sm font-semibold text-[#0A0D14] bg-white border border-[#EEF0F3]"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={!(frontCaptured && backCaptured)}
                      className={`flex-1 px-4 py-4 rounded-2xl text-base font-semibold transition-all active:scale-[0.98] disabled:opacity-50 ${
                        frontCaptured && backCaptured
                          ? "bg-[#0A0D14] text-white hover:bg-[#1F2937] shadow-md"
                          : "bg-[#EEF0F3] text-[#64748B]"
                      }`}
                    >
                      Continue
                    </button>
                  </div>
                </>
              )}

              {step === 3 && account && (
                <>
                  <h2 className="text-sm font-bold text-[#0A0D14] mb-3">Review Deposit</h2>
                  <div className="bg-[#F5F7FA] rounded-2xl p-5 border border-[#EEF0F3] mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-[#64748B]">Account</span>
                      <span className="text-sm font-medium text-[#0A0D14]">
                        {account.name} •••• {account.account_number_last4}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#64748B]">Amount</span>
                      <span className="text-sm font-bold text-[#0A0D14] tabular-nums">
                        ${formatCurrency(amountNum)}
                      </span>
                    </div>
                  </div>

                  {submitError && (
                    <div className="mb-4 flex items-start gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#E53935] text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={submitting}
                      className="px-5 py-4 rounded-2xl text-sm font-semibold text-[#0A0D14] bg-white border border-[#EEF0F3] disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitDeposit}
                      disabled={submitting}
                      className="flex-1 px-4 py-4 rounded-2xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm active:scale-[0.98] transition-all disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : "Submit Deposit"}
                    </button>
                  </div>
                </>
              )}

              {step === 4 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-[#00A86B]/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-[#00A86B]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#0A0D14] mb-2">Deposit Complete</h2>
                  <p className="text-[#64748B] mb-6">
                    ${formatCurrency(amountNum)} has been deposited to your account.
                  </p>
                  <button
                    type="button"
                    onClick={resetFlow}
                    className="px-6 py-3 bg-[#0A0D14] text-white rounded-full font-semibold hover:bg-[#1F2937] active:scale-[0.98] transition-all"
                  >
                    Make Another Deposit
                  </button>
                </div>
              )}
            </>
          )}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
