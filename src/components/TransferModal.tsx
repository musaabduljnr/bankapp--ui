"use client"

import { useState } from "react"
import { X, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react"
import { ACCOUNTS, TRANSACTIONS, CONTACTS, Account, Contact } from "@/data/mockBankData"

interface TransferModalProps {
  open: boolean
  onClose: () => void
  onComplete: (tx: { amount: number; fromId: string; toId: string }) => void
}

interface Step1Data {
  mode: "between" | "p2p"
  fromId: string
  toId: string
  amount: string
  memo: string
}

export default function TransferModal({
  open,
  onClose,
  onComplete,
}: TransferModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [data, setData] = useState<Step1Data>({
    mode: "between",
    fromId: "acc-1",
    toId: "acc-2",
    amount: "",
    memo: "",
  })
  const [confirming, setConfirming] = useState(false)
  const [success, setSuccess] = useState(false)

  const fromAccount = ACCOUNTS.find((a) => a.id === data.fromId)!
  const toAccount = ACCOUNTS.find((a) => a.id === data.toId)!
  const contact = CONTACTS.find((c) => c.id === data.toId)

  const amountNum = parseFloat(data.amount)
  const isValid = amountNum > 0 && !isNaN(amountNum)

  const modeLabel = data.mode === "between" ? "Between Accounts" : "Send to Contact"

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[430px] mx-auto bg-white rounded-t-[32px] p-5 pb-8 shadow-device animate-in slide-in-from-bottom">
        {!success ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => {
                  if (step > 1) setStep((step - 1) as 1 | 2 | 3)
                  else onClose()
                }}
                className="w-8 h-8 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <h2 className="text-lg font-bold text-[#0A0D14]">
                {step === 1 ? modeLabel : step === 2 ? "Review Transfer" : "Confirming"}
              </h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {step === 1 && (
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] mb-2">
                      Transfer From
                    </label>
                    <select
                      value={data.fromId}
                      onChange={(e) => setData({ ...data, fromId: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                    >
                      {ACCOUNTS.filter((a) => a.type !== "credit_card").map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} â€¢â€¢â€¢â€¢ {a.lastFour}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] mb-2">
                      Transfer To
                    </label>
                    <div className="relative">
                      <select
                        value={data.toId}
                        onChange={(e) => {
                          setData({ ...data, toId: e.target.value })
                        }}
                        className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20 appearance-none"
                      >
                        {data.mode === "between"
                          ? ACCOUNTS.filter((a) => a.id !== data.fromId).map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.name} â€¢â€¢â€¢â€¢ {a.lastFour}
                              </option>
                            ))
                          : CONTACTS.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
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
                        value={data.amount}
                        onChange={(e) => setData({ ...data, amount: e.target.value })}
                        placeholder="0.00"
                        className="w-full pl-9 pr-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] mb-2">
                      Memo (optional)
                    </label>
                    <input
                      type="text"
                      value={data.memo}
                      onChange={(e) => setData({ ...data, memo: e.target.value })}
                      placeholder="e.g. Rent payment"
                      className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-[#0A0D14] font-medium">
                      From: ${fromAccount.balance.toFixed(2)}
                    </span>
                    <button
                      onClick={() => {
                        if (isValid) setStep(2)
                      }}
                      disabled={!isValid}
                      className={`w-full px-4 py-3 rounded-xl text-base font-semibold text-white transition-all disabled:opacity-50 tap:scale-95 ${
                        isValid
                          ? "bg-[#E53935] hover:bg-[#C62828] shadow-md"
                          : "bg-[#EEF0F3] text-[#64748B]"
                      }`}
                    >
                      Continue <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="bg-[#F5F7FA] rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-3">
                    Review Transfer
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#64748B]">From</span>
                      <span className="text-sm font-medium text-[#0A0D14]">
                        {fromAccount.name} â€¢â€¢â€¢â€¢ {fromAccount.lastFour}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#64748B]">To</span>
                      <span className="text-sm font-medium text-[#0A0D14]">
                        {data.mode === "between"
                          ? toAccount.name + " â€¢â€¢â€¢â€¢ " + toAccount.lastFour
                          : contact?.name ?? data.toId}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-[#EEF0F3]">
                      <span className="text-sm text-[#64748B]">Amount</span>
                      <span className="text-sm font-bold text-[#0A0D14] tabular-nums">
                        -${amountNum.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setConfirming(true)
                    setTimeout(() => {
                      setConfirming(false)
                      setStep(3)
                    }, 800)
                  }}
                  className="w-full px-4 py-3 rounded-xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm tap:scale-95 transition-all"
                >
                  Confirm Transfer
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-10">
                <div className="w-20 h-20 rounded-full bg-[#00A86B]/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10 text-[#00A86B]" />
                </div>
                <h3 className="text-xl font-bold text-[#0A0D14] mb-2">
                  Transfer Complete
                </h3>
                <p className="text-[#64748B] mb-6">
                  ${amountNum.toFixed(2)} sent successfully.
                </p>
                <button
                  onClick={() => {
                    onComplete({
                      amount: amountNum,
                      fromId: data.fromId,
                      toId: data.toId,
                    })
                    onClose()
                  }}
                  className="w-full px-4 py-3 rounded-xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm tap:scale-95 transition-all"
                >
                  Done
                </button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  )
}
