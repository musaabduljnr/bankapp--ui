"use client"

import Link from "next/link"
import { useState } from "react"
import { Search, ChevronRight, Inbox } from "lucide-react"
import { Transaction } from "@/types/supabase"
import {
  formatCategoryLabel,
  formatCurrency,
  formatTransactionDate,
  getCategoryIcon,
} from "@/lib/format"

interface TransactionListProps {
  transactions: Transaction[]
  isPreview?: boolean
}

export default function TransactionList({
  transactions,
  isPreview = false,
}: TransactionListProps) {
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all")
  const [search, setSearch] = useState("")

  const filtered = transactions.filter((tx) => {
    const amount = Number(tx.amount ?? 0)
    const isCredit = amount >= 0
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
    <section className={isPreview ? "mb-4" : "mb-8"}>
      {!isPreview && (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#0A0D14]">
                Recent Activity
              </h2>
            </div>
            <Link
              href="/accounts/activity"
              className="text-sm font-semibold text-[#0A0D14] flex items-center gap-1"
            >
              View All <ChevronRight size={14} className="text-[#0A0D14]" />
            </Link>
          </div>

          <div className="flex gap-2 mb-6">
            {(["all", "income", "expense"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === tab
                    ? "bg-[#0A0D14] text-white shadow-sm"
                    : "bg-white text-[#64748B] border border-[#EEF0F3]"
                }`}
              >
                {tab === "all" ? "All" : tab === "income" ? "Income" : "Expenses"}
              </button>
            ))}
          </div>

          <div className="relative mb-4">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]"
            />
            <input
              type="text"
              placeholder="Search transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20 transition-all"
            />
          </div>
        </>
      )}

      <div className="space-y-3">
        {filtered.length > 0 ? (
          filtered.map((tx) => {
            const amount = Number(tx.amount ?? 0)
            const isCredit = amount >= 0
            return (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#EEF0F3] transition-all hover:shadow-sm gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-lg">
                    {getCategoryIcon(tx.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0A0D14] truncate">
                      {tx.title}
                    </p>
                    <p className="text-[12px] text-[#64748B] truncate">
                      {formatCategoryLabel(tx.category)} • {formatTransactionDate(tx.created_at)}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`font-bold text-base tabular-nums ${
                      isCredit ? "text-[#007A54]" : "text-[#0A0D14]"
                    }`}
                  >
                    {isCredit ? "+" : "-"}${formatCurrency(Math.abs(amount))}
                  </span>
                  {tx.status === "pending" && (
                    <span className="text-[10px] text-[#9A6700] mt-0.5 block">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-8 px-4 rounded-2xl bg-[#F5F7FA] border border-[#EEF0F3] text-[#64748B]">
            <Inbox className="w-6 h-6 mx-auto mb-2 opacity-60" />
            <p className="text-sm font-medium text-[#0A0D14]">No transactions yet</p>
            <p className="text-xs mt-1">
              {search ? "Try adjusting your search or filter." : "Your recent activity will appear here."}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
