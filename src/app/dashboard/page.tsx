"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Bell,
  Eye,
  EyeOff,
  Copy,
  Send,
  Upload,
  CreditCard,
  History,
  ReceiptText,
  ChevronDown,
  AlertCircle,
  RefreshCw,
} from "lucide-react"
import BottomNav from "@/components/BottomNav"
import TransactionList from "@/components/TransactionList"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAuth } from "@/lib/auth"
import { useAccounts, useTransactions } from "@/hooks/useDashboard"
import { formatCurrency, getGreeting, getInitials } from "@/lib/format"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  )
}

function Dashboard() {
  const { user, profile, seedDemoData } = useAuth()
  const {
    accounts,
    loading: accountsLoading,
    error: accountsError,
    refetch: refetchAccounts,
  } = useAccounts()
  const {
    transactions,
    loading: txLoading,
    error: txError,
    refetch: refetchTransactions,
  } = useTransactions()

  const [balancesHidden, setBalancesHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedAccountId, setSelectedAccountId] = useState<string>("")
  const [greeting, setGreeting] = useState("Welcome")
  const [seedingManual, setSeedingManual] = useState(false)

  useEffect(() => {
    setGreeting(getGreeting())
  }, [])

  useEffect(() => {
    if (accounts.length > 0 && !accounts.some((a) => a.id === selectedAccountId)) {
      setSelectedAccountId(accounts[0].id)
    }
  }, [accounts, selectedAccountId])

  const selectedAccount = accounts.find((a) => a.id === selectedAccountId) ?? accounts[0]
  const displayName =
    profile?.full_name?.trim() ||
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    "Account Holder"
  const initials = getInitials(displayName, user?.email)

  const copyAccount = () => {
    if (!selectedAccount) return
    navigator.clipboard?.writeText(selectedAccount.account_number_last4).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const handleManualSeed = async () => {
    setSeedingManual(true)
    try {
      await seedDemoData()
      await Promise.all([refetchAccounts(), refetchTransactions()])
    } finally {
      setSeedingManual(false)
    }
  }

  const handleRetryAll = () => {
    refetchAccounts()
    refetchTransactions()
  }

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top">
      <div className="device-frame flex flex-col">
        <header className="px-5 pt-5 pb-4 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 shrink-0 rounded-full bg-[#0A0D14] text-white flex items-center justify-center font-bold">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B] font-medium">{greeting}</p>
                <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] truncate">
                  {displayName}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setBalancesHidden((v) => !v)}
                className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center tap-active"
                aria-label="Toggle balances"
              >
                {balancesHidden ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              <Link
                href="/accounts/activity"
                className="relative w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center tap-active"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00A86B] ring-2 ring-white" />
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-28 scroller">
          {(accountsError || txError) && (
            <div className="mt-4 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#E53935]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Unable to load your latest banking data</p>
                  <p className="text-xs text-[#991B1B] mt-0.5">{accountsError || txError}</p>
                </div>
                <button
                  type="button"
                  onClick={handleRetryAll}
                  className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0A0D14] border border-[#FECACA] tap-active"
                >
                  <RefreshCw size={12} />
                  Retry
                </button>
              </div>
            </div>
          )}

          {accountsLoading ? (
            <div className="mt-5 h-48 rounded-[28px] skeleton" />
          ) : selectedAccount ? (
            <section className="mt-5 rounded-[28px] bg-[#0A0D14] p-6 text-white shadow-device">
              <div className="flex items-center justify-between">
                <p className="text-sm text-white/60">Available balance</p>
                <span className="px-3 py-1 rounded-full bg-[#00A86B]/20 text-[#63E6B5] text-[11px] font-semibold capitalize">
                  {selectedAccount.type}
                </span>
              </div>
              <div className="relative mt-3 max-w-full">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <CreditCard size={15} className="text-[#63E6B5]" />
                </div>
                <select
                  value={selectedAccount.id}
                  onChange={(event) => setSelectedAccountId(event.target.value)}
                  aria-label="Select account"
                  className="block w-full min-w-0 appearance-none truncate rounded-xl border border-white/15 bg-white/10 py-2.5 pl-9 pr-9 text-sm font-semibold text-white outline-none"
                >
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id} className="text-[#0A0D14]">
                      {account.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70"
                />
              </div>
              <div className="mt-4 break-all text-[clamp(2rem,10vw,2.5rem)] leading-none font-bold tracking-tight tabular-nums">
                {balancesHidden
                  ? "$••••••"
                  : `$${formatCurrency(Number(selectedAccount.balance ?? 0))}`}
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/50">
                  Account •••• {selectedAccount.account_number_last4}
                </span>
                <button
                  type="button"
                  onClick={copyAccount}
                  className="flex items-center gap-1.5 text-xs text-white/70 tap-active"
                >
                  <Copy size={13} /> {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </section>
          ) : (
            <section className="mt-5 rounded-[28px] bg-[#0A0D14] p-6 text-white shadow-device text-center">
              <p className="text-sm text-white/70 mb-2">No accounts yet</p>
              <p className="text-xs text-white/50 mb-4">
                Set up sample checking, savings, and credit accounts to get started.
              </p>
              <button
                type="button"
                onClick={handleManualSeed}
                disabled={seedingManual}
                className="inline-flex items-center justify-center rounded-full bg-[#00A86B] px-5 py-2.5 text-sm font-semibold text-white tap-active disabled:opacity-60"
              >
                {seedingManual ? "Setting up..." : "Initialize Demo Accounts"}
              </button>
            </section>
          )}

          <section className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/transfer"
              className="bg-[#00A86B] text-white rounded-full py-4 px-5 flex items-center justify-center gap-2 font-semibold tap-active"
            >
              <Send size={17} /> Send
            </Link>
            <Link
              href="/deposit"
              className="bg-white border border-[#EEF0F3] text-[#0A0D14] rounded-full py-4 px-5 flex items-center justify-center gap-2 font-semibold tap-active"
            >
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
              <Link href="/accounts/activity" className="text-xs font-semibold text-[#007A54]">
                See all
              </Link>
            </div>
            {txLoading ? (
              <div className="space-y-3">
                <div className="h-16 rounded-2xl skeleton" />
                <div className="h-16 rounded-2xl skeleton" />
                <div className="h-16 rounded-2xl skeleton" />
              </div>
            ) : (
              <TransactionList transactions={transactions.slice(0, 5)} isPreview />
            )}
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
