"use client"

import Link from "next/link"
import { ArrowRight, Bell, CreditCard, Eye, EyeOff, Send, ShieldCheck, Snowflake } from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/lib/auth"

export default function Hero() {
  const { user } = useAuth()
  const [hidden, setHidden] = useState(false)

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-bank-mint blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-bank-mint px-3 py-1.5 text-xs font-bold text-[#007A54]">
            <span className="h-2 w-2 rounded-full bg-bank-green" />
            New · Instant zero-fee transfers
          </div>
          <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-[1.02] tracking-[-0.055em] text-bank-navy sm:text-6xl lg:text-7xl">
            Banking built for the speed of now.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-bank-slate">
            Send money instantly, manage smart cards, and stay in control—all from one beautifully simple mobile banking experience.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={user ? "/dashboard" : "/login"} className="flex items-center justify-center gap-2 rounded-full bg-bank-navy px-7 py-4 font-semibold text-white transition-all hover:bg-[#1F2937] active:scale-[0.98]">
              {user ? "Go to Dashboard" : "Open Free Account"} <ArrowRight size={18} />
            </Link>
            <Link href="/login?demo=true" className="flex items-center justify-center gap-2 rounded-full border border-bank-border bg-white px-7 py-4 font-semibold transition-all hover:border-[#CBD5E1] active:scale-[0.98]">
              Try Live Demo
            </Link>
          </div>
          <div className="mt-7 flex items-center gap-5 text-xs font-medium text-bank-slate">
            <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-bank-green" /> No monthly fees</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-bank-green" /> 256-bit encryption</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] lg:ml-auto">
          <div className="absolute -left-8 top-20 z-20 hidden items-center gap-3 rounded-2xl border border-bank-border bg-white/95 p-3 shadow-card sm:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bank-mint text-bank-green"><Send size={17} /></span>
            <span><strong className="block text-sm">+$250.00 received</strong><span className="text-xs text-bank-slate">From Sarah · Just now</span></span>
          </div>
          <div className="absolute -right-5 bottom-28 z-20 hidden items-center gap-2 rounded-full border border-bank-border bg-white px-4 py-2.5 text-xs font-semibold shadow-card sm:flex">
            <Snowflake size={14} className="text-bank-green" /> Card frozen · Protected
          </div>

          <div className="relative mx-auto w-[310px] rounded-[3.2rem] border-[8px] border-bank-navy bg-bank-navy p-2 shadow-device">
            <div className="h-[590px] overflow-hidden rounded-[2.55rem] bg-bank-canvas">
              <div className="bg-white px-5 pb-4 pt-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-bank-navy text-xs font-bold text-white">AR</span><span><small className="block text-[10px] text-bank-slate">Good morning</small><strong className="text-sm">Alex Rivera</strong></span></div>
                  <Bell size={17} />
                </div>
                <div className="rounded-[2rem] bg-bank-navy p-5 text-white">
                  <div className="flex items-center justify-between"><small className="text-white/60">Available balance</small><button type="button" onClick={() => setHidden(!hidden)} aria-label="Toggle balance">{hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button></div>
                  <div className="mt-5 text-3xl font-bold tracking-tight">{hidden ? "$••••••" : "$12,480.50"}</div>
                  <div className="mt-8 flex items-center justify-between text-[10px] text-white/60"><span>Checking ·••• 4821</span><span>PREMIUM</span></div>
                </div>
              </div>
              <div className="px-5 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" className="flex items-center justify-center gap-1.5 rounded-full bg-bank-green py-3 text-xs font-bold text-white"><Send size={13} /> Send</button>
                  <button type="button" className="rounded-full border border-bank-border bg-white py-3 text-xs font-bold">Add money</button>
                </div>
                <div className="mt-4 rounded-2xl bg-bank-navy p-4 text-white">
                  <div className="flex items-start justify-between"><CreditCard size={22} /><span className="text-[10px] text-white/60">VIRTUAL</span></div>
                  <div className="mt-10 font-bold tracking-[0.2em]">•••• 4821</div>
                </div>
                <div className="mt-4 space-y-2">
                  {[["Coffee shop", "-$8.50"], ["Salary", "+$4,250"], ["Sarah", "+$250"]].map(([name, amount]) => (
                    <div key={name} className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-xs"><span>{name}</span><strong>{amount}</strong></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
