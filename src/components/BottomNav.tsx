"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { useState } from "react"
import {
  LayoutGrid,
  Send,
  Scan,
  CreditCard,
  MoreHorizontal,
  CheckCircle2,
} from "lucide-react"
import { TabId, NAV_TABS } from "@/lib/navigation"

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutGrid,
  Send,
  Scan,
  CreditCard,
  MoreHorizontal,
}

export default function BottomNav() {
  const pathname = usePathname()
  const [checkTab, setCheckTab] = useState<TabId | null>(null)

  const activeTab: TabId =
    pathname === "/transfer"
      ? "transfer"
      : pathname === "/deposit"
        ? "deposit"
        : pathname === "/cards"
          ? "cards"
          : pathname === "/menu"
            ? "menu"
            : "dashboard"

  const handleTabPress = (id: TabId) => {
    setCheckTab(id)
    setTimeout(() => setCheckTab(null), 300)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom pointer-events-none">
      <div className="mx-auto max-w-[430px] w-full px-4 pb-4 pt-3 pointer-events-auto">
        <div
          className="flex items-center justify-between bg-white/95 rounded-[28px] p-2 shadow-card border border-white/70 glass-blur"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id
            const isChecking = checkTab === tab.id
            const Icon = ICON_MAP[tab.icon]
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => handleTabPress(tab.id)}
                className="flex-1 flex flex-col items-center justify-center px-2 py-1.5 transition-all duration-200 active:scale-[0.98]"
              >
                <div
                  className={`relative flex items-center justify-center w-10 h-8 rounded-full transition-colors duration-200 ${
                    isActive
                      ? "bg-[#E6F9F1]"
                      : "hover:bg-[#F5F7FA]"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${isActive ? "text-[#007A54]" : "text-[#64748B]"}`}
                  />
                  {isChecking && isActive && (
                    <CheckCircle2 className="w-3 h-3 text-[#00A86B] absolute -top-0.5 -right-0.5" />
                  )}
                </div>
                <span
                  className={`mt-1 text-[10px] font-semibold transition-colors ${
                    isActive ? "text-[#0A0D14]" : "text-[#64748B]"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
