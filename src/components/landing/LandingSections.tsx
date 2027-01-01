"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowRight, ChevronDown, LockKeyhole, ShieldCheck, Snowflake, Wifi } from "lucide-react"

const faqs = [
  ["Are there monthly account fees?", "No. The core checking experience is designed to be fee-free, with no monthly maintenance charge."],
  ["How fast are P2P transfers?", "Eligible transfers settle instantly, and recipients can see the transaction as soon as it is completed."],
  ["Can I freeze my card instantly?", "Yes. Card controls let you freeze or unfreeze your virtual card from the app in real time."],
  ["Is this an MVP demo?", "Yes. This is a production-ready frontend demo connected to Supabase; some financial features use demo or mock data."],
]

export default function LandingSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <section className="border-y border-bank-border bg-white px-5 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-bank-border lg:grid-cols-4 lg:divide-y-0">
          {[["$0","Transfer fees"],["<2s","Instant settlement"],["256-bit","Bank-grade encryption"],["24/7","Live card controls"]].map(([value,label]) => (
            <div key={label} className="px-4 py-8 text-center sm:px-8 sm:py-10"><strong className="block text-3xl font-bold tracking-tight">{value}</strong><span className="text-sm text-bank-slate">{label}</span></div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.16em] text-bank-green">Simple by design</p><h2 className="mt-3 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">From signup to spend in minutes.</h2></div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[["01","Create your account","Sign up and verify in under 60 seconds."],["02","Fund & get your card","Instant checking, savings, and virtual debit access."],["03","Send & spend effortlessly","Zero hidden fees, full control from one screen."]].map(([num,title,text]) => (
              <div key={num} className="relative"><div className="text-5xl font-bold text-bank-mint">{num}</div><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-bank-slate">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="bg-bank-navy px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div><p className="text-sm font-bold uppercase tracking-[0.16em] text-[#63E6B5]">Security without compromise</p><h2 className="mt-3 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Your money stays yours.</h2><p className="mt-5 max-w-xl text-lg leading-8 text-white/60">Built with layered protection and controls that put every decision in your hands.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[{icon:LockKeyhole,title:"Row Level Security",text:"Your data is isolated and protected."},{icon:ShieldCheck,title:"Encrypted sessions",text:"Secure authentication end to end."},{icon:Snowflake,title:"Instant card freeze",text:"Stop a card with one tap."},{icon:Wifi,title:"Real-time monitoring",text:"Stay aware of every transaction."}].map(({icon:Icon,title,text}) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-5"><Icon className="text-[#63E6B5]" size={21}/><h3 className="mt-4 font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-white/60">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-bank-canvas px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-3xl"><div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.16em] text-bank-green">Frequently asked</p><h2 className="mt-3 text-4xl font-bold tracking-[-0.045em]">Questions, answered.</h2></div>
          <div className="mt-10 divide-y divide-bank-border rounded-[2rem] border border-bank-border bg-white px-6">
            {faqs.map(([question,answer],index) => {
              const open = openFaq === index
              return <div key={question}><button type="button" onClick={() => setOpenFaq(open ? null : index)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-bold"><span>{question}</span><ChevronDown size={18} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} /></button>{open && <p className="pb-5 pr-8 leading-7 text-bank-slate">{answer}</p>}</div>
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-bank-green p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:p-16">
          <div><p className="text-sm font-bold uppercase tracking-[0.16em] text-white/70">Move money better</p><h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Ready to upgrade how you move money?</h2></div>
          <Link href="/login" className="flex shrink-0 items-center gap-2 rounded-full bg-bank-navy px-7 py-4 font-semibold text-white transition-all hover:bg-[#1F2937] active:scale-[0.98]">Get Started Free <ArrowRight size={18}/></Link>
        </div>
      </section>
    </>
  )
}
