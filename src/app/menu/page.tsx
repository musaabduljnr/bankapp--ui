"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import BottomNav from "@/components/BottomNav"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAuth } from "@/lib/auth"
import { formatMemberSince, getInitials } from "@/lib/format"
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

export default function MenuPage() {
  return (
    <ProtectedRoute>
      <MenuContent />
    </ProtectedRoute>
  )
}

function MenuContent() {
  const router = useRouter()
  const { user, profile, signOut } = useAuth()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [biometric, setBiometric] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const displayName =
    profile?.full_name?.trim() ||
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    "Account Holder"
  const displayEmail = profile?.email || user?.email || "No email on file"
  const initials = getInitials(displayName, displayEmail)
  const memberSince = formatMemberSince(profile?.created_at || user?.created_at)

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
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col">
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

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-28 scroller">
          <section className="mb-6 bg-white rounded-2xl p-5 shadow-card border border-[#EEF0F3]">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 shrink-0 rounded-full bg-[#0A0D14] flex items-center justify-center text-white text-xl font-bold shadow-lg">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-lg font-bold text-[#0A0D14] truncate">{displayName}</p>
                <p className="text-[12px] text-[#64748B] truncate">{displayEmail}</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">Member since {memberSince}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
              >
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#F5F7FA] text-[#0A0D14] text-sm font-medium transition-colors hover:bg-[#EEF0F3]"
              >
                <User className="w-4 h-4" />
                Accounts
              </Link>
              <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                <MoreHorizontal className="w-4 h-4" /> More
              </Button>
            </div>
          </section>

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
                <Toggle
                  checked={notifications}
                  onChange={() => setNotifications((p) => !p)}
                  size="md"
                />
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

          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#0A0D14] mb-4 px-1">Statements</h2>
            <div className="bg-white rounded-2xl p-5 border border-[#EEF0F3] text-center text-[#64748B]">
              <FileText className="w-6 h-6 mx-auto mb-2 opacity-60" />
              <p className="text-sm font-medium text-[#0A0D14]">No statements available yet</p>
              <p className="text-xs mt-1">
                Monthly statements will appear here after your first billing cycle.
              </p>
            </div>
          </section>

          <div className="mt-8">
            <Button
              variant="danger"
              size="md"
              className="w-full flex items-center justify-center gap-2"
              onClick={handleSignOut}
              disabled={signingOut}
            >
              <LogOut className="w-4 h-4" />
              {signingOut ? "Signing out..." : "Log Out"}
            </Button>
          </div>
        </main>
        <BottomNav />

        {drawerOpen && (
          <div className="fixed inset-0 z-[60] flex items-end" onClick={() => setDrawerOpen(false)}>
            <div
              className="absolute inset-0 bg-black/40 glass-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <div
              className="relative w-full max-w-[430px] mx-auto bg-white rounded-t-3xl p-6 shadow-card border-t border-[#EEF0F3] safe-area-bottom"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#0A0D14] flex items-center justify-center text-white text-lg font-bold shadow-lg">
                  {initials}
                </div>
              </div>
              <p className="text-lg font-bold text-[#0A0D14] text-center mb-1">{displayName}</p>
              <p className="text-[13px] text-[#64748B] text-center mb-6">{displayEmail}</p>

              <div className="space-y-2 mb-6">
                <Link
                  href="/dashboard"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F5F7FA] text-[#0A0D14] font-medium text-sm hover:bg-[#EEF0F3]"
                >
                  <User className="w-4 h-4" />
                  Accounts Overview
                </Link>
                <Link
                  href="/cards"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white text-[#0A0D14] font-medium text-sm border border-[#EEF0F3] hover:bg-[#F5F7FA]"
                >
                  <Shield className="w-4 h-4" />
                  Card Security
                </Link>
                <Link
                  href="/accounts/activity"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white text-[#0A0D14] font-medium text-sm border border-[#EEF0F3] hover:bg-[#F5F7FA]"
                >
                  <FileText className="w-4 h-4" />
                  Activity History
                </Link>
                <Button
                  variant="danger"
                  size="md"
                  className="w-full !justify-start flex items-center gap-3 text-left bg-[#FEF2F2] text-[#E53935] border-[#FECACA] hover:bg-[#FEE2E2]"
                  onClick={handleSignOut}
                  disabled={signingOut}
                >
                  <LogOut className="w-4 h-4" />
                  {signingOut ? "Signing out..." : "Log Out"}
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
