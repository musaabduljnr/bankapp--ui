"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAuth } from "@/lib/auth"
import { useCards } from "@/hooks/useDashboard"
import {
  ChevronLeft,
  Lock,
  Unlock,
  Globe,
  Globe2,
  Wifi,
  WifiOff,
  Copy,
  CreditCard,
  AlertCircle,
  RefreshCw,
} from "lucide-react"
import { Toggle } from "@/components/ui/Toggle"
import { Input } from "@/components/ui/Input"

export default function CardsPage() {
  return (
    <ProtectedRoute>
      <CardsContent />
    </ProtectedRoute>
  )
}

function CardsContent() {
  const { user, profile } = useAuth()
  const { cards, loading, error, refetch, updateCard } = useCards()
  const [activeIndex, setActiveIndex] = useState(0)
  const [limitDraft, setLimitDraft] = useState("1000")
  const [actionError, setActionError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const activeCard = cards[activeIndex] ?? cards[0]

  useEffect(() => {
    if (cards.length > 0 && activeIndex >= cards.length) {
      setActiveIndex(0)
    }
  }, [cards.length, activeIndex])

  useEffect(() => {
    if (activeCard) {
      setLimitDraft(String(Number(activeCard.daily_limit ?? 0)))
    }
  }, [activeCard])

  const cardholderName = (
    profile?.full_name?.trim() ||
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    "CARD HOLDER"
  ).toUpperCase()

  const handleToggle = async (
    field: "is_locked" | "allow_international" | "allow_online",
    nextValue: boolean
  ) => {
    if (!activeCard || saving) return
    setActionError(null)
    setSaving(true)
    const { error: updateError } = await updateCard(activeCard.id, { [field]: nextValue })
    if (updateError) {
      setActionError(updateError.message)
    }
    setSaving(false)
  }

  const handleLimitSave = async () => {
    if (!activeCard || saving) return
    const val = Number(limitDraft)
    if (Number.isNaN(val) || val < 0 || val > 50000) {
      setActionError("Daily limit must be between $0 and $50,000.")
      return
    }
    setActionError(null)
    setSaving(true)
    const { error: updateError } = await updateCard(activeCard.id, { daily_limit: val })
    if (updateError) {
      setActionError(updateError.message)
    }
    setSaving(false)
  }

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
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Cards</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          {error && (
            <div className="mb-5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#E53935]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold">Failed to load cards</p>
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

          {actionError && (
            <div className="mb-4 flex items-center gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#E53935] text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{actionError}</span>
            </div>
          )}

          {loading ? (
            <div className="space-y-4">
              <div className="h-56 rounded-3xl skeleton" />
              <div className="h-16 rounded-2xl skeleton" />
              <div className="h-16 rounded-2xl skeleton" />
              <div className="h-16 rounded-2xl skeleton" />
            </div>
          ) : cards.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-3xl bg-white border border-[#EEF0F3]">
              <div className="w-14 h-14 rounded-full bg-[#F5F7FA] flex items-center justify-center mx-auto mb-4 text-[#64748B]">
                <CreditCard className="w-6 h-6" />
              </div>
              <p className="text-base font-bold text-[#0A0D14] mb-1">No cards yet</p>
              <p className="text-sm text-[#64748B]">
                Cards linked to your accounts will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 relative">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-bold text-[#0A0D14]">Your Cards</h2>
                  <span className="text-[11px] text-[#64748B]">
                    {activeIndex + 1} of {cards.length}
                  </span>
                </div>
                <div className="relative h-56 overflow-hidden rounded-3xl">
                  {cards.map((c, i) => (
                    <div
                      key={c.id}
                      className={`absolute top-0 left-0 w-full h-full transition-all duration-500 ease-in-out ${
                        i === activeIndex
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-95 z-0 pointer-events-none"
                      }`}
                    >
                      <div className="w-full h-full rounded-3xl p-5 bg-[radial-gradient(circle_at_top_right,_#00A86B_0%,_#0A0D14_42%,_#05070B_100%)] relative overflow-hidden shadow-card">
                        <div className="w-10 h-7 rounded-md absolute top-5 left-5 shadow-sm border border-white/30 bg-gradient-to-br from-[#F5D889] to-[#9A731B]" />
                        <div className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-white/15 glass-blur border border-white/20">
                          <span className="text-[11px] font-bold text-white">
                            {c.is_locked ? "LOCKED" : "VISA"}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5">
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`text-[11px] font-mono uppercase tracking-widest ${
                                c.card_type === "credit" ? "text-[#F5D889]" : "text-white/70"
                              }`}
                            >
                              {c.card_type === "credit" ? "CREDIT" : "DEBIT"}
                            </span>
                            <div className="flex-1 h-0.5 bg-white/20 rounded-full" />
                          </div>
                          <div className="text-xl sm:text-2xl font-mono text-white tabular-nums font-bold mb-2">
                            •••• •••• •••• {c.last4}
                          </div>
                          <div className="flex justify-between text-[11px] text-white/70">
                            <span className="truncate max-w-[70%]">{cardholderName}</span>
                            <span>{c.expiry}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {cards.length > 1 && (
                  <div className="mt-3 flex justify-center gap-2">
                    {cards.map((c, i) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={`Select card ending in ${c.last4}`}
                        onClick={() => setActiveIndex(i)}
                        className={`h-2 rounded-full transition-all ${
                          i === activeIndex ? "bg-[#0A0D14] w-6" : "bg-[#0A0D14]/25 w-2"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {activeCard && (
                <section className="mb-6">
                  <h2 className="text-sm font-bold text-[#0A0D14] mb-4">Card Controls</h2>
                  <div className="space-y-3">
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                          {activeCard.is_locked ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <Unlock className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0A0D14]">Lock Card</p>
                          <p className="text-[11px] text-[#64748B]">
                            Temporarily freeze all activity
                          </p>
                        </div>
                      </div>
                      <Toggle
                        checked={activeCard.is_locked}
                        onChange={() => handleToggle("is_locked", !activeCard.is_locked)}
                        size="md"
                      />
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                          {activeCard.allow_international ? (
                            <Globe2 className="w-4 h-4" />
                          ) : (
                            <Globe className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0A0D14]">
                            International Transactions
                          </p>
                          <p className="text-[11px] text-[#64748B]">Enable purchases abroad</p>
                        </div>
                      </div>
                      <Toggle
                        checked={activeCard.allow_international}
                        onChange={() =>
                          handleToggle("allow_international", !activeCard.allow_international)
                        }
                        size="md"
                      />
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                          {activeCard.allow_online ? (
                            <Wifi className="w-4 h-4" />
                          ) : (
                            <WifiOff className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0A0D14]">Online Payments</p>
                          <p className="text-[11px] text-[#64748B]">Allow e-commerce transactions</p>
                        </div>
                      </div>
                      <Toggle
                        checked={activeCard.allow_online}
                        onChange={() => handleToggle("allow_online", !activeCard.allow_online)}
                        size="md"
                      />
                    </div>

                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                          <Copy className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#0A0D14]">Daily Spending Limit</p>
                          <p className="text-[11px] text-[#64748B]">
                            ${Number(activeCard.daily_limit ?? 0).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          value={limitDraft}
                          onChange={(e) => setLimitDraft(e.target.value)}
                          onBlur={handleLimitSave}
                          label="Daily Limit ($)"
                          fullWidth={false}
                        />
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
