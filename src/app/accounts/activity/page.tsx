"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Search, AlertCircle, RefreshCw, Inbox } from "lucide-react"
import BottomNav from "@/components/BottomNav"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useTransactions } from "@/hooks/useDashboard"
import {
  formatCategoryLabel,
  formatCurrency,
  formatTransactionDate,
  getCategoryIcon,
} from "@/lib/format"

export default function ActivityPage() {
  return (
    <ProtectedRoute>
      <ActivityContent />
    </ProtectedRoute>
  )
}

function ActivityContent() {
  const { transactions, loading, error, refetch } = useTransactions()
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all")
  const [search, setSearch] = useState("")

  const filtered = transactions.filter((tx) => {
    const isCredit = Number(tx.amount ?? 0) >= 0
    const matchFilter =
      filter === "all"
        ? true
        : filter === "income"
          ? isCredit
          : !isCredit
    const query = search.trim().toLowerCase()
    const matchSearch =
      !query ||
      tx.title.toLowerCase().includes(query) ||
      tx.category.toLowerCase().includes(query)
    return matchFilter && matchSearch
  })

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
              Account Activity
            </h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          {error && (
            <div className="mb-5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#E53935]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Failed to load transactions</p>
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

          <div className="flex gap-2 mb-5">
            {(["all", "income", "expense"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-[0.98] ${
                  filter === tab
                    ? "bg-[#0A0D14] text-white"
                    : "bg-white text-[#64748B] border border-[#EEF0F3]"
                }`}
              >
                {tab === "all" ? "All" : tab === "income" ? "Income" : "Expenses"}
              </button>
            ))}
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#EEF0F3] rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A86B]/20 transition-all"
            />
          </div>

          {loading ? (
            <div className="space-y-3">
              <div className="h-[72px] rounded-2xl skeleton" />
              <div className="h-[72px] rounded-2xl skeleton" />
              <div className="h-[72px] rounded-2xl skeleton" />
              <div className="h-[72px] rounded-2xl skeleton" />
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.length > 0 ? (
                filtered.map((tx) => {
                  const amount = Number(tx.amount ?? 0)
                  const isCredit = amount >= 0
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[#EEF0F3]"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-11 h-11 shrink-0 rounded-full bg-[#F5F7FA] flex items-center justify-center text-lg">
                          {getCategoryIcon(tx.category)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0A0D14] truncate">
                            {tx.title}
                          </p>
                          <p className="text-[12px] text-[#64748B] truncate">
                            {formatCategoryLabel(tx.category)} • {formatTransactionDate(tx.created_at)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`font-bold text-base tabular-nums ${
                            isCredit ? "text-[#007A54]" : "text-[#0A0D14]"
                          }`}
                        >
                          {isCredit ? "+" : "-"}${formatCurrency(Math.abs(amount))}
                        </p>
                        {tx.status === "pending" && (
                          <span className="inline-flex mt-1 px-2 py-0.5 rounded-full bg-[#FFF5E6] text-[#9A6700] text-[10px] font-semibold">
                            Pending
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-12 px-4 rounded-2xl bg-white border border-[#EEF0F3] text-[#64748B]">
                  <Inbox className="w-7 h-7 mx-auto mb-2 opacity-60" />
                  <p className="text-sm font-semibold text-[#0A0D14]">No transactions yet</p>
                  <p className="text-xs mt-1">
                    {search ? "Try a different search term or filter." : "Transfers and deposits will appear here."}
                  </p>
                </div>
              )}
            </div>
          )}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
