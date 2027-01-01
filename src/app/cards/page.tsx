"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import { CARDS } from "@/data/mockBankData"
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
  Globe,
  Globe2,
  Wifi,
  WifiOff,
  Copy,
} from "lucide-react"
import { Toggle } from "@/components/ui/Toggle"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

interface CardControls {
  isLocked: boolean
  internationalEnabled: boolean
  onlineEnabled: boolean
  dailyLimit: number
}

export default function CardsPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [controls, setControls] = useState<CardControls>({
    isLocked: false,
    internationalEnabled: true,
    onlineEnabled: true,
    dailyLimit: 1000,
  })
  const [revealedCard, setRevealedCard] = useState<string | null>(null)
  const [revealTimer, setRevealTimer] = useState<any>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const card = CARDS[activeIndex]
  const cardControls = CARDS.find((c) => c.id === card.id)
  if (!cardControls) return null

  useEffect(() => setControls({
    isLocked: cardControls.isLocked,
    internationalEnabled: cardControls.internationalEnabled,
    onlineEnabled: cardControls.onlineEnabled,
    dailyLimit: cardControls.dailyLimit,
  }), [activeIndex, cardControls])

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
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Cards</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-24 scroller">
          <div className="mb-6 relative">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-[#0A0D14]">Your Cards</h2>
              <span className="text-[11px] text-[#64748B]">{activeIndex + 1} of {CARDS.length}</span>
            </div>
            <div className="relative h-64 overflow-hidden rounded-3xl">
              {CARDS.map((c, i) => (
                <div
                  key={c.id}
                  className={`absolute top-0 left-0 w-full h-full transition-all duration-500 ease-in-out ${i === activeIndex ? "opacity-100 scale-100 z-10" : "opacity-0 scale-90 z-0 pointer-events-none"}`}
                >
                  <div className="w-full h-full rounded-3xl p-5 bg-[radial-gradient(circle_at_top_right,_#00A86B_0%,_#0A0D14_42%,_#05070B_100%)] relative overflow-hidden shadow-card">
                    <div className="w-10 h-7 rounded-md absolute top-5 left-5 shadow-sm border border-white/30 bg-gradient-to-br from-[#F5D889] to-[#9A731B]" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="flex items-center gap-1 mb-1">
                        <span className={`text-[11px] font-mono text-white/70 uppercase tracking-widest ${c.type === "credit" ? "text-[#C9A227]" : ""}`}>
                          {c.type === "credit" ? "CREDIT" : "DEBIT"}
                        </span>
                        <div className="flex-1 h-1 bg-white/20 rounded-full" />
                      </div>
                      <div className="text-2xl font-mono text-white tabular-nums font-bold mb-1">
                        {revealedCard === c.id ? c.cardNumber : "•••• •••• •••• " + c.lastFour}
                      </div>
                      <div className="flex justify-between text-[11px] text-white/60">
                        <span>{c.cardholderName}</span>
                        <span>{c.expiry}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (revealTimer) clearTimeout(revealTimer)
                        setRevealedCard(c.id)
                        setCopied(null)
                        const t = setTimeout(() => setRevealedCard(null), 5000)
                        setRevealTimer(t)
                      }}
                      className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur tap-active"
                    >
                      {revealedCard === c.id ? (
                        <span className="w-4 h-4" />
                      ) : (
                        <span className="w-4 h-4" />
                      )}
                    </button>
                    <div className="absolute top-16 right-5 w-9 h-9 rounded-full bg-[rgba(255,255,255,0.15)] flex items-center justify-center backdrop-blur border border-white/20">
                      {c.type === "credit" ? (
                        <span className="text-xs font-bold text-white">VISA</span>
                      ) : (
                        <span className="text-xs font-bold text-white">VISA</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {CARDS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? "bg-[#0A0D14] w-6" : "bg-[#0A0D14]/30"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-4">Card Controls</h2>
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    {controls.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Lock Card</p>
                    <p className="text-[11px] text-[#64748B]">Temporarily freeze all activity</p>
                  </div>
                </div>
                <Toggle
                  checked={controls.isLocked}
                  onChange={() => setControls({ ...controls, isLocked: !controls.isLocked })}
                  size="md"
                />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    {controls.internationalEnabled ? <Globe2 className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">International Transactions</p>
                    <p className="text-[11px] text-[#64748B]">Enable purchases abroad</p>
                  </div>
                </div>
                <Toggle
                  checked={controls.internationalEnabled}
                  onChange={() => setControls({ ...controls, internationalEnabled: !controls.internationalEnabled })}
                  size="md"
                />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    {controls.onlineEnabled ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Online Payments</p>
                    <p className="text-[11px] text-[#64748B]">Allow e-commerce transactions</p>
                  </div>
                </div>
                <Toggle
                  checked={controls.onlineEnabled}
                  onChange={() => setControls({ ...controls, onlineEnabled: !controls.onlineEnabled })}
                  size="md"
                />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    <Copy className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Daily Spending Limit</p>
                    <p className="text-[11px] text-[#64748B]">${controls.dailyLimit.toFixed(2)}</p>
                  </div>
                </div>
                <Input
                  value={controls.dailyLimit.toString()}
                  onChange={(e) => {
                    const val = parseInt(e.target.value)
                    if (!isNaN(val) && val >= 0 && val <= 5000) {
                      setControls({ ...controls, dailyLimit: val })
                    }
                  }}
                  label="Daily Limit ($)"
                  fullWidth={false}
                />
              </div>
            </div>
          </section>
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
