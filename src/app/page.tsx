"use client"

import { useState } from "react"
import Link from "next/link"
import { Bell, Eye, EyeOff, Copy, Send, Upload, CreditCard, History, ReceiptText, ChevronDown } from "lucide-react"
import BottomNav from "@/components/BottomNav"
import TransactionList from "@/components/TransactionList"
import ProtectedRoute from "@/components/ProtectedRoute"
import { ACCOUNTS, TRANSACTIONS } from "@/data/mockBankData"

export default function HomePage() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  )
}

function Dashboard() {
  const [balancesHidden, setBalancesHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedAccountId, setSelectedAccountId] = useState(ACCOUNTS[0].id)
  const selectedAccount = ACCOUNTS.find(account => account.id === selectedAccountId) ?? ACCOUNTS[0]

  const copyAccount = () => {
    navigator.clipboard?.writeText(selectedAccount.lastFour)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] safe-area-top">
      <div className="device-frame flex flex-col h-screen">
        <header className="px-5 pt-5 pb-4 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0A0D14] text-white flex items-center justify-center font-bold">AR</div>
              <div>
                <p className="text-xs text-[#64748B] font-medium">Good morning</p>
                <h1 className="text-lg font-bold tracking-tight text-[#0A0D14]">Alex Rivera</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setBalancesHidden(v => !v)} className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center tap-active" aria-label="Toggle balances">
                {balancesHidden ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              <button className="relative w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center tap-active" aria-label="Notifications">
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00A86B] ring-2 ring-white" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-28 scroller">
          <section className="mt-5 rounded-[28px] bg-[#0A0D14] p-6 text-white shadow-device">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/60">Available balance</p>
              <span className="px-3 py-1 rounded-full bg-[#00A86B]/20 text-[#63E6B5] text-[11px] font-semibold">Premium</span>
            </div>
            <div className="relative mt-3 max-w-full">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <CreditCard size={15} className="text-[#63E6B5]" />
              </div>
              <select
                value={selectedAccount.id}
                onChange={(event) => setSelectedAccountId(event.target.value)}
                aria-label="Select account"
                className="block w-full min-w-0 appearance-none truncate rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-9 text-sm font-semibold text-white outline-none transition-colors focus:border-[#63E6B5]/70 focus:ring-2 focus:ring-[#00A86B]/25"
              >
                {ACCOUNTS.map(account => (
                  <option key={account.id} value={account.id} className="text-[#0A0D14]">
                    {account.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70" />
            </div>
            <div className="mt-4 break-all text-[clamp(2rem,10vw,2.5rem)] leading-none font-bold tracking-tight tabular-nums">
              {balancesHidden ? "$••••••" : `$${selectedAccount.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
            </div>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-white/50">Account •••• {selectedAccount.lastFour}</span>
              <button onClick={copyAccount} className="flex items-center gap-1.5 text-xs text-white/70 tap-active">
                <Copy size={13} /> {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </section>

          <section className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/transfer" className="bg-[#00A86B] text-white rounded-full py-4 px-5 flex items-center justify-center gap-2 font-semibold tap-active">
              <Send size={17} /> Send / Transfer
            </Link>
            <Link href="/deposit" className="bg-white border border-[#EEF0F3] text-[#0A0D14] rounded-full py-4 px-5 flex items-center justify-center gap-2 font-semibold tap-active">
              <Upload size={17} /> Add money
            </Link>
          </section>

          <section className="mt-7">
            <h2 className="sr-only">Quick services</h2>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Transfer", icon: Send, href: "/transfer" },
                { label: "Pay bills", icon: ReceiptText, href: "/transfer" },
                { label: "Cards", icon: CreditCard, href: "/cards" },
                { label: "History", icon: History, href: "/accounts/activity" },
              ].map(({ label, icon: Icon, href }) => (
                <Link key={label} href={href} className="flex flex-col items-center gap-2 tap-active">
                  <span className="w-14 h-14 rounded-2xl bg-white border border-[#EEF0F3] flex items-center justify-center text-[#0A0D14] shadow-card">
                    <Icon size={21} />
                  </span>
                  <span className="text-[11px] font-semibold text-[#64748B]">{label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold tracking-tight">Recent activity</h2>
              <Link href="/accounts/activity" className="text-xs font-semibold text-[#007A54]">See all</Link>
            </div>
            <TransactionList transactions={TRANSACTIONS.slice(0, 5)} isPreview />
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
