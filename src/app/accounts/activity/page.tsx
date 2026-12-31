"use client"

import { useState } from "react"
import Link from "next/link"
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
          <div className="flex items-center justify-between">
          <Link
            href="/"
            className="w-8 h-8 rounded-2xl bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors"
          >
            <span className="w-4 h-4">
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                className="w-4 h-4 rotate-180"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14]">Account Activity</h1>
            <span className="w-8" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          <div className="flex gap-2 mb-6">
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
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-white border border-[#EEF0F3] rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00A86B]/20 transition-all"
            />
          </div>

          <div className="space-y-3">
            {filtered.length > 0 ? (
              filtered.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 bg-white rounded-2xl border border-[#EEF0F3]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-lg">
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
                    className={`font-bold text-base tabular-nums ${
                      tx.type === "credit" ? "text-[#00A86B]" : "text-[#0A0D14]"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "-"}
                    ${tx.amount.toFixed(2)}
                  </span>
                  {tx.status === "pending" && (
                    <span className="text-[10px] text-[#64748B] mt-0.5 block">
                      Pending
                    </span>
                  )}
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
