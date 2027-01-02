"use client"

import { Eye, EyeOff, ChevronRight } from "lucide-react"
import { Account } from "@/types/supabase"
import { formatCurrency } from "@/lib/format"
import { Button } from "./ui/Button"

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
  const isCredit = account.type === "credit"
  const balance = Number(account.balance ?? 0)
  const creditLimit = account.credit_limit ? Number(account.credit_limit) : null
  const availableCredit = isCredit && creditLimit !== null ? Math.max(0, creditLimit - balance) : null
  const displayBalance = balancesHidden ? "•••••" : formatCurrency(balance)

  const progress =
    isCredit && availableCredit !== null && creditLimit && creditLimit > 0
      ? (availableCredit / creditLimit) * 100
      : 100

  return (
    <div
      className="bg-white rounded-3xl p-5 shadow-card border border-[#EEF0F3] active:scale-[0.98] transition-transform duration-200"
      onClick={onPress}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#0A0D14]">
            {account.name}
          </h3>
          <p className="text-[12px] text-[#64748B] mt-0.5">
            •••• {account.account_number_last4}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            onTogglePrivacy?.()
          }}
          aria-label="Toggle balance visibility"
        >
          {balancesHidden ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </Button>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-3xl font-bold text-[#0A0D14] tracking-tight tabular-nums">
          ${displayBalance}
        </span>
      </div>

      {isCredit && availableCredit !== null && creditLimit !== null ? (
        <>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-[#64748B] font-medium">
              Available Credit
            </span>
            <span className="text-[11px] font-bold text-[#0A0D14]">
              ${formatCurrency(availableCredit)}
            </span>
          </div>
          <div className="w-full bg-[#EEF0F3] rounded-full h-1.5 overflow-hidden mb-3">
            <div
              className="bg-[#00A86B] h-full rounded-full"
              style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
            />
          </div>
        </>
      ) : null}

      <footer
        className="pt-3 border-t border-[#EEF0F3] flex items-center justify-between"
      >
        {isCredit ? (
          <Button variant="ghost" size="sm" className="text-[#E53935] hover:text-[#C62828]">
            Pay Card <ChevronRight size={14} className="text-[#E53935] shrink-0" />
          </Button>
        ) : (
          <span className="text-[11px] text-[#64748B]">
            Available: ${formatCurrency(balance)}
          </span>
        )}
      </footer>
    </div>
  )
}