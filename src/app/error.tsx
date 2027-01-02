"use client"

import { useEffect } from "react"
import Link from "next/link"
import { AlertCircle, RefreshCw } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("App runtime error:", error)
  }, [error])

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col items-center justify-center px-6 text-center">
        <div className="w-14 h-14 rounded-full bg-[#FEF2F2] flex items-center justify-center text-[#E53935] mb-4">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h1 className="text-xl font-bold text-[#0A0D14] mb-2">Something went wrong</h1>
        <p className="text-sm text-[#64748B] mb-2 max-w-xs break-words">
          {error.message || "An unexpected error occurred while rendering this page."}
        </p>
        {error.digest && (
          <p className="text-[11px] font-mono text-[#94A3B8] mb-6">Ref: {error.digest}</p>
        )}
        <div className="flex flex-col gap-3 w-full max-w-xs mt-4">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0A0D14] text-white font-semibold text-sm active:scale-[0.98] transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Try again
          </button>
          <Link
            href="/dashboard"
            className="w-full px-5 py-3 rounded-full bg-white border border-[#EEF0F3] text-[#0A0D14] font-semibold text-sm active:scale-[0.98] transition-all"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
