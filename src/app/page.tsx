"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Sun,
  Moon,
  Search,
  Bell,
  CirclePlus,
  Send,
  Upload,
  CreditCard,
  Menu,
  Eye,
  EyeOff,
  ChevronRight,
} from "lucide-react"
import BottomNav from "@/components/BottomNav"
import AccountCard from "@/components/AccountCard"
import TransactionList from "@/components/TransactionList"
import { ACCOUNTS, TRANSACTIONS, TABS } from "@/data/mockBankData"

export default function HomePage() {
  const [balancesHidden, setBalancesHidden] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTransactions = TRANSACTIONS.filter(
    (tx) =>
      !searchQuery ||
      tx.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
        {/* Header */}
        <header className="px-5 pt-4 pb-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-lg font-bold text-[#012169] leading-tight">
                Good morning, {typeof window !== "undefined" ? "Alex" : "Alex"}
              </h1>
              <p className="text-[13px] text-[#64748b]">
                Manage your finances with confidence
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="w-9 h-9 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute right-1 top-1 w-2 h-2 rounded-full bg-[#E31837] border-2 border-white" />
              </button>
              <img
                src="https://ui-avatars.com/api/?name=Alex+Rivera&background=012169&color=fff"
                alt="Profile"
                className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm"
              />
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
            <input
              type="text"
              placeholder="Search transactions, accounts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20 transition-all"
            />
          </div>
        </header>

        {/* Account summary cards */}
        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          <section className="mb-6 space-y-4">
            {ACCOUNTS.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                balancesHidden={balancesHidden}
                onTogglePrivacy={() => setBalancesHidden((p) => !p)}
                onPress={() => {}}
              />
            ))}
          </section>

          {/* Privacy toggle note */}
          <div className="px-4 mb-3 flex items-center justify-center text-[11px] text-[#64748b]">
            <span className={balancesHidden ? "text-[#E31837]" : "text-[#64748b]"}>
              {balancesHidden ? "Balances hidden" : "Balances visible"}
            </span>
          </div>

          {/* Quick actions row */}
          <section className="mb-6 space-y-4">
            <h2 className="text-sm font-bold text-[#012169] mb-3 px-1">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3 px-1">
              {[
                { label: "Transfer", icon: "Send", to: "/transfer" },
                { label: "Pay Bills", icon: "Send", to: "/transfer" },
                { label: "Deposit", icon: "Upload", to: "/deposit" },
                { label: "Send Money", icon: "Send", to: "/transfer" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.to}
                  className="flex flex-col items-center justify-center gap-1.5 bg-white p-3 rounded-2xl border border-[#E2E8F0] shadow-sm tap:scale-95 active:scale-95 transition-all text-decoration-none"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    {action.icon === "Send" ? (
                      <Send className="w-4 h-4" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-[#64748b]">
                    {action.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Recent transactions preview */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#012169]">
                Recent Transactions
              </h2>
              <Link
                href="/accounts/activity"
                className="text-xs font-semibold text-[#012169] flex items-center gap-1"
              >
                View All <ChevronRight size={12} className="text-[#012169]" />
              </Link>
            </div>
            <TransactionList
              transactions={filteredTransactions.slice(0, 5)}
              isPreview
            />
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
