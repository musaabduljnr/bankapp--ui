"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import { CARDS, Account } from "@/data/mockBankData"
import {
  ToggleRight,
  ToggleLeft,
  Lock,
  Unlock,
  Globe,
  Globe2,
  Wifi,
  WifiOff,
  Copy,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
} from "lucide-react"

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
  const [revealTimer, setRevealTimer] = useState<ReturnType<
    typeof setTimeout
  > | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const card = CARDS[activeIndex]
  const cardControls = CARDS.find((c) => c.id === card.id)!

  useEffect(() => {
    setControls({
      isLocked: cardControls.isLocked,
      internationalEnabled: cardControls.internationalEnabled,
      onlineEnabled: cardControls.onlineEnabled,
      dailyLimit: cardControls.dailyLimit,
    })
  }, [activeIndex, cardControls])

  return (
    <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
        <header className="px-5 pt-4 pb-2">
          <Link
            href="/"
            className="w-8 h-8 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
          </Link>
          <h1 className="text-lg font-bold text-[#012169]">Cards</h1>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          {/* Card Carousel */}
          <div className="mb-6 relative">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold text-[#012169]">
                Your Cards
              </h2>
              <span className="text-[11px] text-[#64748b]">
                {activeIndex + 1} of {CARDS.length}
              </span>
            </div>

            <div className="relative h-64 overflow-hidden rounded-3xl">
              {CARDS.map((c, i) => (
                <div
                  key={c.id}
                  className={`absolute top-0 left-0 w-full h-full transition-all duration-500 ease-in-out ${
                    i === activeIndex
                      ? "opacity-100 scale-100 z-10"
                      : i === (activeIndex + CARDS.length - 1) % CARDS.length ||
                        i === (activeIndex + 1) % CARDS.length
                        ? "opacity-30 scale-90 z-0"
                        : "hidden"
                  }`}
                >
                  <div className="w-full h-full rounded-3xl p-5 bg-gradient-to-br from-[#012169] to-[#0a1a4d] relative overflow-hidden shadow-card">
                    {/* Card chip */}
                    <div className="w-10 h-7 bg-[#B8860B] rounded-sm absolute top-5 left-5 shadow-sm border border-[#D4AF37]/30" />

                    {/* Card number */}
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="flex items-center gap-1 mb-1">
                        <span
                          className={`text-[11px] font-mono text-white/70 uppercase tracking-widest ${
                            c.type === "credit" ? "text-[#C9A227]" : ""
                          }`}
                        >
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

                    {/* Reveal / copy button */}
                    <button
                      onClick={() => {
                        if (revealTimer) clearTimeout(revealTimer)
                        setRevealedCard(c.id)
                        setCopied(null)
                        const t = setTimeout(() => setRevealedCard(null), 5000)
                        setRevealTimer(t)
                      }}
                      className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur"
                    >
                      {revealedCard === c.id ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>

                    {/* Type badge */}
                    <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[rgba(255,255,255,0.15)] flex items-center justify-center backdrop-blur border border-white/20">
                      {c.type === "credit" ? (
                        <span className="text-xs font-bold text-white">VISA</span>
                      ) : (
                        <span className="text-xs font-bold text-white">VISA</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Carousel nav */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {CARDS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeIndex
                        ? "bg-[#012169] w-6"
                        : "bg-[#012169]/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Card side controls */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[calc(50%+60px)] flex gap-2">
              <button
                onClick={() =>
                  setActiveIndex((i) => (i === 0 ? CARDS.length - 1 : i - 1))
                }
                className="w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setActiveIndex((i) => (i === CARDS.length - 1 ? 0 : i + 1))
                }
                className="w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card Controls */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#012169] mb-4">Card Controls</h2>

            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      Lock Card
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Temporarily freeze all activity
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setControls((p) => {
                      const n = { ...p, isLocked: !p.isLocked }
                      CARDS.find((c) => c.id === card!.id)!.isLocked = n.isLocked
                      return n
                    })
                  }
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    controls.isLocked ? "bg-[#E31837]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      controls.isLocked
                        ? "right-1"
                        : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      controls.isLocked ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    {controls.internationalEnabled ? (
                      <Globe2 className="w-4 h-4" />
                    ) : (
                      <Globe className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      International Transactions
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Enable purchases abroad
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setControls((p) => {
                      const n = { ...p, internationalEnabled: !p.internationalEnabled }
                      CARDS.find((c) => c.id === card!.id)!.internationalEnabled = n.internationalEnabled
                      return n
                    })
                  }
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    controls.internationalEnabled ? "bg-[#012169]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      controls.internationalEnabled ? "right-1" : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      controls.internationalEnabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    {controls.onlineEnabled ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      Online Payments
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Enable e-commerce purchases
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setControls((p) => {
                      const n = { ...p, onlineEnabled: !p.onlineEnabled }
                      CARDS.find((c) => c.id === card!.id)!.onlineEnabled = n.onlineEnabled
                      return n
                    })
                  }
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    controls.onlineEnabled ? "bg-[#012169]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      controls.onlineEnabled ? "right-1" : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      controls.onlineEnabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0]">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-[#012169]">
                    Daily Spending Limit
                  </p>
                  <span className="text-sm font-bold text-[#012169] tabular-nums">
                    ${controls.dailyLimit.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={controls.dailyLimit}
                  onChange={(e) => {
                    const v = parseInt(e.target.value)
                    setControls((p) => {
                      const n = { ...p, dailyLimit: v }
                      CARDS.find((c) => c.id === card!.id)!.dailyLimit = n.dailyLimit
                      return n
                    })
                  }}
                  className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#012169]"
                />
              </div>
            </div>
          </section>

          {/* Card number reveal feedback */}
          {revealedCard && (
            <div className="bg-[#10B981]/5 border border-[#10B981]/20 rounded-xl p-3 mb-4 text-center">
              <p className="text-xs font-medium text-[#10B980]">
                Card number revealed for 5 seconds
              </p>
            </div>
          )}

          {copied && (
            <div className="bg-[#10B981]/5 border border-[#10B981]/20 rounded-xl p-3 mb-4 text-center">
              <p className="text-xs font-medium text-[#10B980]">Copied to clipboard</p>
            </div>
          )}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
