"use client"

import { useState } from "react"
import Link from "next/link"
import BottomNav from "@/components/BottomNav"
import { USER } from "@/data/mockBankData"
import {
  LogOut,
  User,
  Shield,
  FileText,
  Bell,
  Moon,
  Sun,
  ChevronRight,
} from "lucide-react"
import { Toggle } from "@/components/ui/Toggle"
import { Button } from "@/components/ui/Button"

const STATEMENTS = [
  { id: "s-1", month: "December 2026", status: "Available" },
  { id: "s-2", month: "November 2026", status: "Available" },
  { id: "s-3", month: "October 2026", status: "Available" },
  { id: "s-4", month: "September 2026", status: "Available" },
]

export default function MenuPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [biometric, setBiometric] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
        <header className="px-5 pt-4 pb-2">
          <Link
            href="/"
            className="w-8 h-8 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </Link>
          <h1 className="text-lg font-bold text-[#012169]">Menu</h1>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          {/* Profile section (also rendered in drawer) */}
          <section className="mb-6 bg-white rounded-2xl p-5 shadow-card border border-[#E2E8F0]">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-full bg-[#012169] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                A
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-[#012169]">{USER.name}</p>
                <p className="text-[13px] text-[#64748b]">Member since {USER.memberSince}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                <span className="relative">☰</span>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/" className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F6F9] text-[#012169] text-sm font-medium transition-colors hover:bg-[#E2E8F0]">
                <User className="w-4 h-4" />
                Profile
              </Link>
              <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                <span className="relative">☰</span> Menu
              </Button>
            </div>
          </section>

          {/* Settings */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#012169] mb-4 px-1">Settings</h2>
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">Biometric Login</p>
                    <p className="text-[11px] text-[#64748b]">Sign in with Face ID / Touch ID</p>
                  </div>
                </div>
                <Toggle checked={biometric} onChange={() => setBiometric((p) => !p)} size="md" />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">Notifications</p>
                    <p className="text-[11px] text-[#64748b]">Transaction alerts & updates</p>
                  </div>
                </div>
                <Toggle checked={notifications} onChange={() => setNotifications((p) => !p)} size="md" />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">Dark Mode</p>
                    <p className="text-[11px] text-[#64748b]">Switch to dark appearance</p>
                  </div>
                </div>
                <Toggle checked={darkMode} onChange={() => setDarkMode((p) => !p)} size="md" />
              </div>
            </div>
          </section>

          {/* Statements */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#012169] mb-4 px-1">Statements</h2>
            <div className="space-y-2">
              {STATEMENTS.map((s) => (
                <Button key={s.id} variant="outline" size="sm" className="w-full text-left" style={{ paddingLeft: 16, paddingRight: 16 }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#012169]">{s.month} Statement</p>
                      <p className="text-[11px] text-[#64748b]">{s.status}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#64748b]" />
                </Button>
              ))}
            </div>
          </section>

          {/* Logout */}
          <div className="mt-8">
            <Button variant="danger" size="md" className="w-full flex items-center justify-center gap-2">
              <LogOut className="w-4 h-4" />
              Log Out
            </Button>
          </div>
        </main>
        <BottomNav />

        {/* Drawer overlay */}
        {drawerOpen && (
          <div className="fixed inset-0 z-[60] flex items-end" onClick={() => setDrawerOpen(false)}>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
            <div className="w-full bg-white rounded-t-3xl p-6 shadow-card border-t border-[#E2E8F0] transition-all duration-300" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-center mb-4">
                <div className="w-10 h-10 rounded-full bg-[#012169] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  A
                </div>
              </div>
              <p className="text-lg font-bold text-[#012169] text-center mb-1">{USER.name}</p>
              <p className="text-[13px] text-[#64748b] text-center mb-6">{USER.email}</p>

              <div className="space-y-1 mb-8">
                <Button variant="ghost" size="md" onClick={() => setDrawerOpen(false)} className="w-full flex items-center gap-3 text-left bg-[#F4F6F9] text-[#012169] font-medium text-sm hover:bg-[#E2E8F0]">
                  <User className="w-4 h-4" />
                  Profile & Settings
                </Button>
                <Button variant="outline" size="md" className="w-full flex items-center gap-3 text-left bg-white text-[#012169] font-medium text-sm border-[#012169] hover:bg-[#F4F6F9]">
                  <Shield className="w-4 h-4" />
                  Security
                </Button>
                <Button variant="outline" size="md" className="w-full flex items-center gap-3 text-left bg-white text-[#012169] font-medium text-sm border-[#012169] hover:bg-[#F4F6F9]">
                  <FileText className="w-4 h-4" />
                  Statements
                </Button>
                <Button variant="outline" size="md" className="w-full flex items-center gap-3 text-left bg-white text-[#012169] font-medium text-sm border-[#012169] hover:bg-[#F4F6F9]">
                  <Bell className="w-4 h-4" />
                  Notifications
                </Button>
                <Button variant="danger" size="md" className="w-full flex items-center gap-3 text-left bg-[#FEF2F2] text-[#E31837] border-[#FECACA] hover:bg-[#FEE2E2]">
                  <LogOut className="w-4 h-4" />
                  Log Out
                </Button>
              </div>

              <Button variant="ghost" size="sm" onClick={() => setDrawerOpen(false)} className="w-full">
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
