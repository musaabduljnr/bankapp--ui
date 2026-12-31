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
import { TabId, TABS } from "@/data/mockBankData"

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

  const activeTab = TABS.find((t) => pathname === `/${t.id}`)?.id ?? "accounts"

  const handleTabPress = (id: TabId) => {
    setCheckTab(id)
    setTimeout(() => setCheckTab(null), 300)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-[430px] w-full px-4 pb-6 pt-3 sm:pb-8 sm:pt-5">
        <div
          className="flex items-center justify-between bg-white rounded-3xl p-1.5 shadow-card border border-white/60"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id
            const isChecking = checkTab === tab.id
            const Icon = ICON_MAP[tab.icon]
            return (
              <Link
                key={tab.id}
              href={tab.id === "accounts" ? "/" : `/${tab.id}`}
                onClick={() => handleTabPress(tab.id)}
                className="flex-1 items-center justify-center px-3 py-2.5 transition-all duration-200 tap:scale-95"
              >
                <div
                  className={`flex items-center gap-1.5 rounded-xl p-1.5 transition-colors duration-200 ${
                    isActive
                      ? "bg-[rgba(1,33,105,0.08)]"
                      : ""
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${isActive ? "text-[#012169]" : "text-[#64748b]"}`}
                  />
                  {isChecking && isActive && (
                    <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                  )}
                </div>
                <span
                  className={`mt-0.5 text-[10px] font-medium transition-colors ${
                    isActive ? "text-[#012169]" : "text-[#64748b]"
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
