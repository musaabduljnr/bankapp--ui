"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface PageHeaderProps {
  title: string
  subtitle?: string
  backUrl?: string
  rightAction?: React.ReactNode
  viewAllUrl?: string
  viewAllLabel?: string
}

export function PageHeader({
  title,
  subtitle,
  backUrl,
  rightAction,
  viewAllUrl,
  viewAllLabel,
}: PageHeaderProps) {
  return (
    <header className="px-5 pt-4 pb-2">
      <div className="flex items-center justify-between mb-4">
        {backUrl && (
          <Link
            href={backUrl}
            className="w-8 h-8 rounded-2xl bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </Link>
        )}
        <div className="flex-1">
          <h1 className="text-lg font-bold text-[#0A0D14] leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[13px] text-[#64748B]">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {rightAction}
        </div>
      </div>
      {viewAllUrl && viewAllLabel && (
        <Link
          href={viewAllUrl}
          className="text-xs font-semibold text-[#0A0D14] flex items-center gap-1"
        >
          {viewAllLabel} <ChevronRight size={12} className="text-[#0A0D14]" />
        </Link>
      )}
    </header>
  )
}
