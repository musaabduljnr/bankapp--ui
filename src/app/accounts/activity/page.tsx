"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"
import BottomNav from "@/components/BottomNav"
import { TRANSACTIONS } from "@/data/mockBankData"

export default function ActivityPage() {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all")
  const [search, setSearch] = useState("")

  const filtered = TRANSACTIONS.filter((tx) => {
    const matchFilter =
      filter === "all"
        ? true
        : filter === "income"
          ? tx.type === "credit"
          : tx.type === "debit"
    const matchSearch =
      tx.merchant.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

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
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Account Activity</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          <div className="flex gap-2 mb-5">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-[0.98] ${
                filter === "all"
                  ? "bg-[#0A0D14] text-white"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("income")}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-[0.98] ${
                filter === "income"
                  ? "bg-[#0A0D14] text-white"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Income
            </button>
            <button
              onClick={() => setFilter("expense")}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all active:scale-[0.98] ${
                filter === "expense"
                  ? "bg-[#0A0D14] text-white"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Expenses
            </button>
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

          <div className="space-y-3">
            {filtered.length > 0 ? (
              filtered.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[#EEF0F3]"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-11 h-11 shrink-0 rounded-full bg-[#F5F7FA] flex items-center justify-center text-lg">
                      {tx.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0A0D14] truncate">
                        {tx.merchant}
                      </p>
                      <p className="text-[12px] text-[#64748B] truncate">
                        {tx.category} • {tx.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`font-bold text-base tabular-nums ${
                        tx.type === "credit" ? "text-[#007A54]" : "text-[#0A0D14]"
                      }`}
                    >
                      {tx.type === "credit" ? "+" : "-"}${tx.amount.toFixed(2)}
                    </p>
                    {tx.status === "pending" && (
                      <span className="inline-flex mt-1 px-2 py-0.5 rounded-full bg-[#FFF5E6] text-[#9A6700] text-[10px] font-semibold">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-[#64748B] text-sm">
                No transactions found.
              </div>
            )}
          </div>
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
