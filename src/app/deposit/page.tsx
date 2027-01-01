"use client"

import { useState } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import {
  ACCOUNTS,
  TRANSACTIONS,
} from "@/data/mockBankData"
import { Upload, CheckCircle2, ArrowLeft, Camera } from "lucide-react"

export default function DepositPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [accountId, setAccountId] = useState("acc-1")
  const [amount, setAmount] = useState("")
  const [frontCaptured, setFrontCaptured] = useState(false)
  const [backCaptured, setBackCaptured] = useState(false)
  const [success, setSuccess] = useState(false)

  const account = ACCOUNTS.find((a) => a.id === accountId)!
  const amountNum = parseFloat(amount)
  const canSubmit = amountNum > 0 && !isNaN(amountNum) && frontCaptured && backCaptured

  if (success) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] safe-area-top safe-area-bottom">
        <div className="device-frame flex flex-col h-screen">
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
          <main className="flex-1 overflow-y-auto px-5 pt-5 pb-24 scroller">
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-[#00A86B]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#00A86B]" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0D14] mb-2">
                Deposit Submitted
              </h2>
              <p className="text-[#64748B] mb-6">
                ${amountNum.toFixed(2)} is pending review.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2.5 bg-[#0A0D14] text-white rounded-xl font-medium hover:bg-[#1F2937] active:scale-[0.98] transition-all"
              >
                Done
              </button>
            </div>
          </main>
          <BottomNav />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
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

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-24 scroller">
          {step === 1 && (
            <>
              <h2 className="text-sm font-bold text-[#0A0D14] mb-6">
                Choose Account
              </h2>
              <div className="space-y-3">
                {ACCOUNTS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAccountId(a.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      accountId === a.id
                        ? "bg-[#0A0D14]/05 border-[#0A0D14] shadow-sm"
                        : "bg-white border-[#EEF0F3]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#0A0D14]">
                        {a.name}
                      </p>
                      <p className="text-[12px] text-[#64748B]">
                        •••• {a.lastFour}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#0A0D14] tabular-nums">
                        ${a.balance.toFixed(2)}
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
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-4 bg-[#F5F7FA] border border-[#EEF0F3] rounded-2xl text-xl focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  />
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setStep(2)}
                  disabled={!amount || parseFloat(amount) <= 0}
                  className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-50 ${
                    amount && parseFloat(amount) > 0
                      ? "bg-[#E53935] hover:bg-[#C62828] shadow-md"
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
              <h2 className="text-sm font-bold text-[#0A0D14] mb-6">
                Capture Check
              </h2>
              <p className="text-[13px] text-[#64748B] mb-8 text-center">
                Take clear photos of the front and back of your check
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0A0D14] mb-3">
                    Front of Check
                  </label>
                  <button
                    onClick={() => setFrontCaptured((p) => !p)}
                    className={`h-48 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                      frontCaptured
                        ? "border-[#00A86B] bg-[#E6F9F1] text-[#00A86B]"
                        : "border-[#EEF0F3] bg-white text-[#64748B] hover:border-[#0A0D14]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium">
                      {frontCaptured ? "Captured" : "Capture Front"}
                    </span>
                    {frontCaptured && (
                      <CheckCircle2 className="w-4 h-4 ml-1" />
                    )}
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0A0D14] mb-3">
                    Back of Check
                  </label>
                  <button
                    onClick={() => setBackCaptured((p) => !p)}
                    className={`h-48 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                      backCaptured
                        ? "border-[#00A86B] bg-[#E6F9F1] text-[#00A86B]"
                        : "border-[#EEF0F3] bg-white text-[#64748B] hover:border-[#0A0D14]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium">
                      {backCaptured ? "Captured" : "Capture Back"}
                    </span>
                    {backCaptured && (
                      <CheckCircle2 className="w-4 h-4 ml-1" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setStep(3)}
                  disabled={!(frontCaptured && backCaptured)}
                  className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-50 ${
                    frontCaptured && backCaptured
                      ? "bg-[#0A0D14] hover:bg-[#1F2937] shadow-md"
                      : "bg-[#EEF0F3] text-[#64748B]"
                  }`}
                >
                  Continue
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-sm font-bold text-[#0A0D14] mb-2">
                Review Deposit
              </h2>
              <div className="bg-[#F5F7FA] rounded-2xl p-5 border border-[#EEF0F3] mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-[#64748B]">Account</span>
                  <span className="text-sm font-medium text-[#0A0D14]">
                    {account.name} •••• {account.lastFour}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#64748B]">Amount</span>
                  <span className="text-sm font-bold text-[#0A0D14] tabular-nums">
                    ${amountNum.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setStep(4)}
                className="w-full px-4 py-4 rounded-2xl text-base font-semibold text-white bg-[#0A0D14] hover:bg-[#1F2937] shadow-sm active:scale-[0.98] transition-all"
              >
                Submit Deposit
              </button>
            </>
          )}

          {step === 4 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-[#00A86B]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#00A86B]" />
              </div>
              <h2 className="text-xl font-bold text-[#0A0D14] mb-2">
                Deposit Submitted
              </h2>
              <p className="text-[#64748B] mb-6">
                ${amountNum.toFixed(2)} is pending review.
              </p>
              <button
                onClick={() => setSuccess(true)}
                className="px-6 py-2.5 bg-[#0A0D14] text-white rounded-xl font-medium hover:bg-[#1F2937] active:scale-[0.98] transition-all"
              >
                Done
              </button>
            </div>
          )}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
