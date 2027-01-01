"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import BottomNav from "@/components/BottomNav"
import { USER } from "@/data/mockBankData"
import { useAuth } from "@/lib/auth"
import {
  LogOut,
  User,
  Shield,
  FileText,
  Bell,
  Moon,
  Sun,
  ChevronRight,
  MoreHorizontal,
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
  const router = useRouter()
  const { signOut } = useAuth()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [biometric, setBiometric] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleSignOut = async () => {
    setSigningOut(true)
    try {
      await signOut()
    } finally {
      router.replace("/login")
      router.refresh()
      setSigningOut(false)
    }
  }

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
              <ChevronRight className="w-4 h-4 rotate-180" />
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">Menu</h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-24 scroller">
          {/* Profile section (also rendered in drawer) */}
          <section className="mb-6 bg-white rounded-2xl p-5 shadow-card border border-[#EEF0F3]">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-full bg-[#0A0D14] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                A
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-[#0A0D14]">{USER.name}</p>
                <p className="text-[13px] text-[#64748B]">Member since {USER.memberSince}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/dashboard" className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F5F7FA] text-[#0A0D14] text-sm font-medium transition-colors hover:bg-[#EEF0F3]">
                <User className="w-4 h-4" />
                Profile
              </Link>
              <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                <MoreHorizontal className="w-4 h-4" /> Menu
              </Button>
            </div>
          </section>

          {/* Settings */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-4 px-1">Settings</h2>
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Biometric Login</p>
                    <p className="text-[11px] text-[#64748B]">Sign in with Face ID / Touch ID</p>
                  </div>
                </div>
                <Toggle checked={biometric} onChange={() => setBiometric((p) => !p)} size="md" />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Notifications</p>
                    <p className="text-[11px] text-[#64748B]">Transaction alerts & updates</p>
                  </div>
                </div>
                <Toggle checked={notifications} onChange={() => setNotifications((p) => !p)} size="md" />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#EEF0F3] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                    {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0D14]">Dark Mode</p>
                    <p className="text-[11px] text-[#64748B]">Switch to dark appearance</p>
                  </div>
                </div>
                <Toggle checked={darkMode} onChange={() => setDarkMode((p) => !p)} size="md" />
              </div>
            </div>
          </section>

          {/* Statements */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-4 px-1">Statements</h2>
            <div className="space-y-2">
              {STATEMENTS.map((s) => (
                <Button key={s.id} variant="outline" size="sm" className="w-full !justify-between text-left" style={{ paddingLeft: 16, paddingRight: 16 }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0A0D14]">{s.month} Statement</p>
                      <p className="text-[11px] text-[#64748B]">{s.status}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#64748B]" />
                </Button>
              ))}
            </div>
          </section>

          {/* Logout */}
          <div className="mt-8">
            <Button variant="danger" size="md" className="w-full flex items-center justify-center gap-2" onClick={handleSignOut} disabled={signingOut}>
              <LogOut className="w-4 h-4" />
              {signingOut ? "Signing out..." : "Log Out"}
            </Button>
          </div>
        </main>
        <BottomNav />

        {/* Drawer overlay */}
        {drawerOpen && (
          <div className="fixed inset-0 z-[60] flex items-end" onClick={() => setDrawerOpen(false)}>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
            <div className="w-full bg-white rounded-t-3xl p-6 shadow-card border-t border-[#EEF0F3] transition-all duration-300" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-center mb-4">
                <div className="w-10 h-10 rounded-full bg-[#0A0D14] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  A
                </div>
              </div>
              <p className="text-lg font-bold text-[#0A0D14] text-center mb-1">{USER.name}</p>
              <p className="text-[13px] text-[#64748B] text-center mb-6">{USER.email}</p>

              <div className="space-y-1 mb-8">
                <Button variant="ghost" size="md" onClick={() => setDrawerOpen(false)} className="w-full !justify-start flex items-center gap-3 text-left bg-[#F5F7FA] text-[#0A0D14] font-medium text-sm hover:bg-[#EEF0F3]">
                  <User className="w-4 h-4" />
                  Profile & Settings
                </Button>
                <Button variant="outline" size="md" className="w-full !justify-start flex items-center gap-3 text-left bg-white text-[#0A0D14] font-medium text-sm border-[#0A0D14] hover:bg-[#F5F7FA]">
                  <Shield className="w-4 h-4" />
                  Security
                </Button>
                <Button variant="outline" size="md" className="w-full !justify-start flex items-center gap-3 text-left bg-white text-[#0A0D14] font-medium text-sm border-[#0A0D14] hover:bg-[#F5F7FA]">
                  <FileText className="w-4 h-4" />
                  Statements
                </Button>
                <Button variant="outline" size="md" className="w-full !justify-start flex items-center gap-3 text-left bg-white text-[#0A0D14] font-medium text-sm border-[#0A0D14] hover:bg-[#F5F7FA]">
                  <Bell className="w-4 h-4" />
                  Notifications
                </Button>
                <Button variant="danger" size="md" className="w-full !justify-start flex items-center gap-3 text-left bg-[#FEF2F2] text-[#E53935] border-[#FECACA] hover:bg-[#FEE2E2]" onClick={handleSignOut} disabled={signingOut}>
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
