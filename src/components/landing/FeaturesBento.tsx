"use client"

import { useState } from "react"
import { Camera, Check, ScanLine, Shield, SlidersHorizontal, Snowflake, Zap } from "lucide-react"

export default function FeaturesBento() {
  const [frozen, setFrozen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [limit, setLimit] = useState(65)

  return (
    <section id="features" className="bg-bank-canvas px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-bank-green">Everything in one place</p>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Money management, minus the friction.</h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <article className="group rounded-[2rem] border border-bank-border bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover lg:col-span-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bank-mint text-bank-green"><Zap size={21} /></div>
            <h3 className="mt-5 text-2xl font-bold">Instant transfers</h3>
            <p className="mt-2 max-w-md text-bank-slate">Move money to friends in seconds, with clear status and zero transfer fees.</p>
            <div className="mt-8 rounded-3xl bg-bank-canvas p-5">
              <div className="flex items-center justify-between"><span className="text-sm font-semibold">Send to</span><span className="text-xs text-bank-slate">3 contacts</span></div>
              <div className="mt-4 flex gap-3">{["SM","JL","AK"].map((name, i) => <div key={name} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xs font-bold ring-2 ring-white">{name}</div>)}</div>
              <div className="mt-5 flex gap-2">{[25,50,100].map(amount => <span key={amount} className="rounded-full border border-bank-border bg-white px-4 py-2 text-sm font-bold">${amount}</span>)}</div>
            </div>
          </article>

          <article id="cards" className="group relative overflow-hidden rounded-[2rem] bg-bank-navy p-7 text-white shadow-card transition-all hover:-translate-y-1 lg:col-span-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#63E6B5]"><Snowflake size={21} /></div>
            <h3 className="mt-5 text-2xl font-bold">Smart virtual cards</h3>
            <p className="mt-2 text-white/60">Create, freeze, and control your card instantly.</p>
            <div className="mt-8 rotate-[-4deg] rounded-[1.75rem] bg-gradient-to-br from-[#00B875] to-[#007A54] p-6 shadow-xl">
              <div className="flex justify-between"><span className="font-bold">BoA</span><span className="text-xs">VIRTUAL</span></div>
              <div className="mt-12 text-lg font-bold tracking-[0.22em]">•••• 4821</div>
            </div>
            <button type="button" onClick={() => setFrozen(!frozen)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-3 text-sm font-semibold hover:bg-white/15">
              {frozen ? <Check size={16} /> : <Snowflake size={16} />} {frozen ? "Card frozen" : "Freeze card"}
            </button>
          </article>

          <article className="group rounded-[2rem] border border-bank-border bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover lg:col-span-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bank-mint text-bank-green"><Camera size={21} /></div>
            <h3 className="mt-5 text-2xl font-bold">Mobile check deposits</h3>
            <p className="mt-2 text-bank-slate">Snap, verify, and deposit checks without visiting a branch.</p>
            <div className="mt-8 rounded-3xl bg-bank-canvas p-5">
              <div className="mx-auto flex h-28 items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white"><ScanLine size={30} className="text-bank-green" /></div>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-bank-green"><Check size={14} /> Check verified</div>
            </div>
          </article>

          <article className="group rounded-[2rem] border border-bank-border bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-cardHover lg:col-span-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bank-mint text-bank-green"><Shield size={21} /></div>
            <h3 className="mt-5 text-2xl font-bold">Total privacy control</h3>
            <p className="mt-2 text-bank-slate">Hide balances and set spending limits in real time.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button type="button" onClick={() => setHidden(!hidden)} className="rounded-3xl bg-bank-navy p-5 text-left text-white">
                <span className="text-xs text-white/60">Available balance</span>
                <strong className="mt-3 block text-2xl">{hidden ? "$••••••" : "$12,480.50"}</strong>
              </button>
              <div className="rounded-3xl bg-bank-canvas p-5">
                <div className="flex items-center justify-between"><SlidersHorizontal size={17} /><strong>{limit}%</strong></div>
                <input type="range" min="10" max="100" value={limit} onChange={(event) => setLimit(Number(event.target.value))} className="mt-5 w-full accent-bank-green" aria-label="Spending limit" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
