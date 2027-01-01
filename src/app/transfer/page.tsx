"use client"

import { useState } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import TransferModal from "@/components/TransferModal"
import {
  ACCOUNTS,
  TRANSACTIONS,
  CONTACTS,
  Contact,
} from "@/data/mockBankData"
import { Send, CheckCircle2 } from "lucide-react"

interface TransferFormData {
  mode: "between" | "p2p"
  fromId: string
  toId: string
  amount: string
  memo: string
}

export default function TransferPage() {
  const [mode, setMode] = useState<"between" | "p2p">("between")
  const [form, setForm] = useState<TransferFormData>({
    mode: "between",
    fromId: "acc-1",
    toId: "acc-2",
    amount: "",
    memo: "",
  })
  const [modalOpen, setModalOpen] = useState(false)
  const [success, setSuccess] = useState(false)
  const [txList, setTxList] = useState([...TRANSACTIONS])
  const [accounts, setAccounts] = useState([...ACCOUNTS])

  const toOptions =
    mode === "between"
      ? ACCOUNTS.filter((a) => a.id !== form.fromId)
      : CONTACTS.map((c) => ({ id: c.id, name: c.name } as Contact))

  const fromAccount = ACCOUNTS.find((a) => a.id === form.fromId)
  const toItem =
    mode === "between"
      ? ACCOUNTS.find((a) => a.id === form.toId)
      : CONTACTS.find((c) => c.id === form.toId)

  const amount = parseFloat(form.amount)
  const canContinue = amount > 0 && !isNaN(amount) && !!fromAccount

  const handleSubmit = () => {
    if (!canContinue) return
    setModalOpen(true)
  }

  const handleComplete = (tx: { amount: number; fromId: string; toId: string }) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === tx.fromId
          ? { ...a, balance: Number((a.balance - tx.amount).toFixed(2)) }
          : a
      )
    )

    const newTx = {
      id: `tx-${Date.now()}`,
      date: "Today",
      merchant:
        mode === "between"
          ? ACCOUNTS.find((a) => a.id === tx.toId)?.name ??
            "Internal Transfer"
          : CONTACTS.find((c) => c.id === tx.toId)?.name ?? "P2P Transfer",
      category: "Transfer",
      amount: tx.amount,
      type: "debit" as "debit" | "credit",
      status: "completed" as "completed" | "pending",
      icon: "↔",
    }
    setTxList((prev) => [newTx, ...prev])
    setSuccess(true)
    setModalOpen(false)
    setForm({ ...form, amount: "" })
    setTimeout(() => setSuccess(false), 4000)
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
              <Send className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Pay & Transfer</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-24 scroller">
          <div className="mb-5 flex items-center justify-center">
            <button
              onClick={() => setMode("between")}
              className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all ${
                mode === "between"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Between Accounts
            </button>
            <button
              onClick={() => setMode("p2p")}
              className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all ml-2 ${
                mode === "p2p"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Send to Contact
            </button>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-2">
                  From Account
                </label>
                <select
                  value={form.fromId}
                  onChange={(e) =>
                    setForm({ ...form, fromId: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                >
                  {ACCOUNTS.filter((a) => a.type !== "credit_card").map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} •••• {a.lastFour} (${a.balance.toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-2">
                  To {mode === "between" ? "Account" : "Contact"}
                </label>
                <div className="relative">
                  <select
                    value={form.toId}
                    onChange={(e) => setForm({ ...form, toId: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20 appearance-none"
                  >
                    {toOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name}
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
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    placeholder="0.00"
                    className="w-full pl-9 pr-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  />
                </div>
                {form.amount && !canContinue && (
                  <p className="text-[11px] text-[#E53935] mt-1">
                    Please enter a valid amount.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-2">
                  Memo (optional)
                </label>
                <input
                  type="text"
                  value={form.memo}
                  onChange={(e) => setForm({ ...form, memo: e.target.value })}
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
                    ${fromAccount.balance.toFixed(2)}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canContinue}
                className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-50 ${
                  canContinue
                    ? "bg-[#E53935] hover:bg-[#C62828] shadow-md"
                    : "bg-[#EEF0F3] text-[#64748B]"
                }`}
              >
                Continue <Send className="w-4 h-4 ml-2" />
              </button>
            </div>
          </form>

          <div className="mt-8">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-3">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {txList.slice(0, 5).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#EEF0F3]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-lg">
                      {tx.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#0A0D14] truncate">
                        {tx.merchant}
                      </p>
                      <p className="text-[12px] text-[#64748B] truncate">
                        {tx.category} • {tx.date}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-bold text-sm tabular-nums ${
                      tx.type === "credit" ? "text-[#00A86B]" : "text-[#0A0D14]"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "-"}
                    ${tx.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
        <BottomNav />
      </div>

      <TransferModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onComplete={handleComplete}
      />

      {success && (
        <div className="fixed bottom-24 left-0 right-0 z-[70] px-5 pointer-events-none">
          <div className="mx-auto max-w-[430px] flex items-center gap-3 bg-[#00A86B] text-white px-4 py-3 rounded-2xl shadow-card pointer-events-auto transition-transform">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">Transfer completed successfully</span>
          </div>
        </div>
      )}
    </div>
  )
}
