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
      <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
        <div className="device-frame flex flex-col h-screen">
          <header className="px-5 pt-4 pb-2">
            <Link
              href="/"
              className="w-8 h-8 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
            <h1 className="text-lg font-bold text-[#012169]">Deposit</h1>
          </header>
          <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
              </div>
              <h2 className="text-xl font-bold text-[#012169] mb-2">
                Deposit Submitted
              </h2>
              <p className="text-[#64748b] mb-6">
                ${amountNum.toFixed(2)} is pending review.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2.5 bg-[#012169] text-white rounded-xl font-medium hover:bg-[#001a52] transition-colors tap:scale-95"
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
    <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
        <header className="px-5 pt-4 pb-2">
          <Link
            href="/"
            className="w-8 h-8 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
          <h1 className="text-lg font-bold text-[#012169]">Deposit</h1>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          {step === 1 && (
            <>
              <h2 className="text-sm font-bold text-[#012169] mb-6">
                Choose Account
              </h2>
              <div className="space-y-3">
                {ACCOUNTS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAccountId(a.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      accountId === a.id
                        ? "bg-[#012169]/05 border-[#012169] shadow-sm"
                        : "bg-white border-[#E2E8F0]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#012169]">
                        {a.name}
                      </p>
                      <p className="text-[12px] text-[#64748b]">
                        •••• {a.lastFour}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#012169] tabular-nums">
                        ${a.balance.toFixed(2)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <h2 className="text-sm font-bold text-[#012169] mb-3 px-1">
                  Enter Check Amount
                </h2>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#012169] font-medium text-lg">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-4 bg-[#F4F6F9] border border-[#E2E8F0] rounded-2xl text-xl focus:outline-none focus:ring-2 focus:ring-[#012169]/20"
                  />
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setStep(2)}
                  disabled={!amount || parseFloat(amount) <= 0}
                  className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all disabled:opacity-50 tap:scale-95 active:scale-95 ${
                    amount && parseFloat(amount) > 0
                      ? "bg-[#E31837] hover:bg-[#c91530] shadow-md"
                      : "bg-[#E2E8F0] text-[#64748b]"
                  }`}
                >
                  Continue
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-sm font-bold text-[#012169] mb-6">
                Capture Check
              </h2>
              <p className="text-[13px] text-[#64748b] mb-8 text-center">
                Take clear photos of the front and back of your check
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#012169] mb-3">
                    Front of Check
                  </label>
                  <button
                    onClick={() => setFrontCaptured((p) => !p)}
                    className={`h-48 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                      frontCaptured
                        ? "border-[#10B981] bg-[#ECFDF5] text-[#10B981]"
                        : "border-[#E2E8F0] bg-white text-[#64748b] hover:border-[#012169]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F4F6F9] flex items-center justify-center">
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
                  <label className="block text-sm font-medium text-[#012169] mb-3">
                    Back of Check
                  </label>
                  <button
                    onClick={() => setBackCaptured((p) => !p)}
                    className={`h-48 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${
                      backCaptured
                        ? "border-[#10B981] bg-[#ECFDF5] text-[#10B981]"
                        : "border-[#E2E8F0] bg-white text-[#64748b] hover:border-[#012169]"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-[#F4F6F9] flex items-center justify-center">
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
                  className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all disabled:opacity-50 tap:scale-95 active:scale-95 ${
                    frontCaptured && backCaptured
                      ? "bg-[#012169] hover:bg-[#001a52] shadow-md"
                      : "bg-[#E2E8F0] text-[#64748b]"
                  }`}
                >
                  Continue
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-sm font-bold text-[#012169] mb-2">
                Review Deposit
              </h2>
              <div className="bg-[#F4F6F9] rounded-2xl p-5 border border-[#E2E8F0] mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-[#64748b]">Account</span>
                  <span className="text-sm font-medium text-[#012169]">
                    {account.name} •••• {account.lastFour}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#64748b]">Amount</span>
                  <span className="text-sm font-bold text-[#012169] tabular-nums">
                    ${amountNum.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setStep(4)}
                className="w-full px-4 py-4 rounded-2xl text-base font-semibold text-white bg-[#012169] hover:bg-[#001a52] shadow-sm tap:scale-95 transition-all"
              >
                Submit Deposit
              </button>
            </>
          )}

          {step === 4 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-[#10B981]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
              </div>
              <h2 className="text-xl font-bold text-[#012169] mb-2">
                Deposit Submitted
              </h2>
              <p className="text-[#64748b] mb-6">
                ${amountNum.toFixed(2)} is pending review.
              </p>
              <button
                onClick={() => setSuccess(true)}
                className="px-6 py-2.5 bg-[#012169] text-white rounded-xl font-medium hover:bg-[#001a52] transition-colors tap:scale-95"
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
