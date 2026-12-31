"use client"

import { Eye, EyeOff, ChevronRight } from "lucide-react"
import { Account } from "@/data/mockBankData"

interface AccountCardProps {
  account: Account
  balancesHidden: boolean
  onTogglePrivacy?: () => void
  onPress?: () => void
}

export default function AccountCard({
  account,
  balancesHidden,
  onTogglePrivacy,
  onPress,
}: AccountCardProps) {
  const isCredit = account.type === "credit_card"
  const displayBalance = balancesHidden ? "•••••" : account.balance.toFixed(2)

  const progress =
    isCredit && account.availableCredit !== undefined && account.creditLimit
      ? (account.availableCredit / account.creditLimit) * 100
      : 100

  return (
    <article
      className="bg-white rounded-2xl p-5 shadow-card border border-[#E2E8F0] tap:scale-[0.98] active:scale-[0.98] transition-transform duration-200"
      onClick={onPress}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#012169]">
            {account.name}
          </h3>
          <p className="text-[12px] text-[#64748b] mt-0.5">
            •••• {account.lastFour}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onTogglePrivacy?.()
          }}
          className="p-1.5 text-[#64748b] hover:text-[#012169] rounded-md transition-colors"
          aria-label="Toggle balance visibility"
        >
          {balancesHidden ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-3xl font-bold text-[#012169] tabular-nums">
          ${displayBalance}
        </span>
      </div>

      {isCredit && account.availableCredit !== undefined && account.creditLimit ? (
        <>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-[#64748b] font-medium">
              Available Credit
            </span>
            <span className="text-[11px] font-bold text-[#012169]">
              ${account.availableCredit.toFixed(2)}
            </span>
          </div>
          <div className="w-full bg-[#E2E8F0] rounded-full h-1.5 overflow-hidden mb-3">
            <div
              className="bg-[#012169] h-full rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </>
      )}

      <footer
        className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between"
      >
        {isCredit ? (
          <button className="text-xs font-semibold text-[#E31837] flex items-center gap-1">
            Pay Card <ChevronRight size={14} className="text-[#E31837] shrink-0" />
          </button>
        ) : (
          <span className="text-[11px] text-[#64748b]">
            Available: ${account.balance.toFixed(2)}
          </span>
        )}
      </footer>
    </article>
  )
}
