"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { useAuth } from "@/lib/auth"

const links = [
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Cards", href: "#cards" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-bank-border/80 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Main navigation">
        <Link href="/landing" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="BoA home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bank-navy text-sm text-white">B</span>
          <span>BoA</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-bank-slate transition-colors hover:text-bank-navy">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <Link href="/dashboard" className="rounded-full px-5 py-3 text-sm font-semibold hover:bg-bank-canvas">Go to Dashboard</Link>
          ) : (
            <Link href="/login" className="rounded-full px-5 py-3 text-sm font-semibold hover:bg-bank-canvas">Log In</Link>
          )}
          <Link href={user ? "/dashboard" : "/login"} className="flex items-center gap-2 rounded-full bg-bank-navy px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1F2937] active:scale-[0.98]">
            {user ? "Open Dashboard" : "Get Started"} <ArrowUpRight size={15} />
          </Link>
        </div>

        <button type="button" onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-full bg-bank-canvas md:hidden" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[60] bg-bank-navy/40 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)}>
          <div className="ml-auto h-full w-[86%] max-w-sm bg-white p-6 shadow-device" onClick={(event) => event.stopPropagation()}>
            <div className="mb-10 flex items-center justify-between">
              <span className="font-bold">BoA</span>
              <button type="button" onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-bank-canvas" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-semibold hover:bg-bank-canvas">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              <Link href={user ? "/dashboard" : "/login"} onClick={() => setOpen(false)} className="rounded-full border border-bank-border px-5 py-3 text-center font-semibold">
                {user ? "Go to Dashboard" : "Log In"}
              </Link>
              <Link href={user ? "/dashboard" : "/login"} onClick={() => setOpen(false)} className="rounded-full bg-bank-navy px-5 py-3 text-center font-semibold text-white">
                {user ? "Open Dashboard" : "Get Started"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
