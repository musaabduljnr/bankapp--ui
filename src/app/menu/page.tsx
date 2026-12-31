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
  Moon,
  Sun,
  Bell,
  ChevronRight,
} from "lucide-react"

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
                <p className="text-lg font-bold text-[#012169]">
                  {USER.name}
                </p>
                <p className="text-[13px] text-[#64748b]">
                  Member since {USER.memberSince}
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(true)}
                className="w-9 h-9 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
                aria-label="Open menu"
              >
                <span className="relative">☰</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F6F9] text-[#012169] text-sm font-medium transition-colors hover:bg-[#E2E8F0]"
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
              <button
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#E2E8F0] text-[#64748b] text-sm font-medium transition-colors hover:bg-[#F4F6F9]"
              >
                <span className="relative">☰</span>
                Menu
              </button>
            </div>
          </section>

          {/* Settings */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#012169] mb-4 px-1">
              Settings
            </h2>
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      Biometric Login
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Sign in with Face ID / Touch ID
                    </p>
                  </div>
                </div>
                <button
                  role="switch"
                  aria-checked={biometric}
                  onClick={() => setBiometric((p) => !p)}
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    biometric ? "bg-[#012169]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      biometric ? "right-1" : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      biometric ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      Notifications
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Transaction alerts & updates
                    </p>
                  </div>
                </div>
                <button
                  role="switch"
                  aria-checked={notifications}
                  onClick={() => setNotifications((p) => !p)}
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    notifications ? "bg-[#012169]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      notifications ? "right-1" : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      notifications ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                    {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#012169]">
                      Dark Mode
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Switch to dark appearance
                    </p>
                  </div>
                </div>
                <button
                  role="switch"
                  aria-checked={darkMode}
                  onClick={() => setDarkMode((p) => !p)}
                  className={`relative w-10 h-5 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none ${
                    darkMode ? "bg-[#012169]" : ""
                  }`}
                >
                  <span
                    className={`absolute top-1 ${
                      darkMode ? "right-1" : "left-1"
                    } w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                      darkMode ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Statements */}
          <section className="mb-6">
            <h2 className="text-sm font-bold text-[#012169] mb-4 px-1">
              Statements
            </h2>
            <div className="space-y-2">
              {STATEMENTS.map((s) => (
                <button
                  key={s.id}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-[#E2E8F0] text-left tap:scale-95 active:scale-95 transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F4F6F9] flex items-center justify-center text-[#012169]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#012169]">
                        {s.month} Statement
                      </p>
                      <p className="text-[11px] text-[#64748b]">{s.status}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#64748b]" />
                </button>
              ))}
            </div>
          </section>

          {/* Logout */}
          <div className="mt-8">
            <button
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-base font-semibold text-[#E31837] bg-[#FEF2F2] border border-[#FECACA] tap:scale-95 active:scale-95 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </main>
        <BottomNav />

        {/* Drawer overlay */}
        {drawerOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-end"
            onClick={() => setDrawerOpen(false)}
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <div
              className="w-full bg-white rounded-t-3xl p-6 shadow-card border-t border-[#E2E8F0] transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center mb-4">
                <div className="w-10 h-10 rounded-full bg-[#012169] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  A
                </div>
              </div>
              <p className="text-lg font-bold text-[#012169] text-center mb-1">
                {USER.name}
              </p>
              <p className="text-[13px] text-[#64748b] text-center mb-6">
                {USER.email}
              </p>

              <div className="space-y-1 mb-8">
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left bg-[#F4F6F9] rounded-xl text-[#012169] font-medium text-sm transition-colors hover:bg-[#E2E8F0]"
                >
                  <User className="w-4 h-4" />
                  Profile & Settings
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-3 text-left bg-white rounded-xl text-[#64748b] font-medium text-sm border border-[#E2E8F0] transition-colors hover:bg-[#F4F6F9]"
                >
                  <Shield className="w-4 h-4 text-[#012169]" />
                  Security
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-3 text-left bg-white rounded-xl text-[#64748b] font-medium text-sm border border-[#E2E8F0] transition-colors hover:bg-[#F4F6F9]"
                >
                  <FileText className="w-4 h-4 text-[#012169]" />
                  Statements
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-3 text-left bg-white rounded-xl text-[#64748b] font-medium text-sm border border-[#E2E8F0] transition-colors hover:bg-[#F4F6F9]"
                >
                  <Bell className="w-4 h-4 text-[#012169]" />
                  Notifications
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-3 text-left bg-white rounded-xl text-[#E31837] font-medium text-sm border border-[#FECACA] transition-colors hover:bg-[#FEF2F2]"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </div>

              <button
                onClick={() => setDrawerOpen(false)}
                className="w-full py-3 rounded-xl text-[#012169] font-medium text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
