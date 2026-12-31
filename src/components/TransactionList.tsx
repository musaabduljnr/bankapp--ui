"use client"

import {
  Transaction,
  ACCOUNTS,
} from "@/data/mockBankData"
import Link from "next/link"
import { useState } from "react"
import { Search, Filter, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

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
    <section className={`mb-${isPreview ? 4 : 8}`}>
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
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === "all"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("income")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === "income"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Income
            </button>
            <button
              onClick={() => setFilter("expense")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === "expense"
                  ? "bg-[#0A0D14] text-white shadow-sm"
                  : "bg-white text-[#64748B] border border-[#EEF0F3]"
              }`}
            >
              Expenses
            </button>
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
            const account =
              ACCOUNTS.find((a) => a.lastFour === tx.id.split("-")[1]) ||
              ACCOUNTS[0]
            return (
              <div key={tx.id}>
                <Link
                  href="#"
                  className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#EEF0F3] transition-all hover:shadow-sm"
                >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-lg">
                    {tx.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0A0D14] truncate">
                      {tx.merchant}
                    </p>
                    <p className="text-[12px] text-[#64748B] truncate">
                      {tx.category} â€¢ {tx.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`font-bold text-base tabular-nums ${
                      tx.type === "credit"
                        ? "text-[#007A54]"
                        : "text-[#0A0D14]"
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
              </Link>
              </div>
            )
          })
        ) : (
          <div className="text-center py-8 text-[#64748B] text-sm">
            No transactions found.
          </div>
        )}
      </div>
    </section>
  )
}
