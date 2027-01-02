"use client"

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { useAuth } from '@/lib/auth'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, seeding, authError, retryAuth } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!loading && !authError && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname || '/dashboard')}`)
    }
  }, [user, loading, authError, router, pathname])

  if (authError && !user) {
    return (
      <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
        <div className="device-frame flex flex-col items-center justify-center px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#FEF2F2] flex items-center justify-center text-[#E53935] mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-[#0A0D14] mb-2">Unable to connect</h1>
          <p className="text-sm text-[#64748B] mb-6 max-w-xs">{authError}</p>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <button
              type="button"
              onClick={() => retryAuth()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0A0D14] text-white font-semibold text-sm active:scale-[0.98] transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Try again
            </button>
            <button
              type="button"
              onClick={() => router.replace('/login')}
              className="w-full px-5 py-3 rounded-full bg-white border border-[#EEF0F3] text-[#0A0D14] font-semibold text-sm active:scale-[0.98] transition-all"
            >
              Go to Sign In
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (loading || seeding || !user) {
    return (
      <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
        <div className="device-frame flex flex-col px-5 pt-6 pb-24">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full skeleton" />
              <div className="space-y-2">
                <div className="h-3 w-20 rounded-full skeleton" />
                <div className="h-4 w-32 rounded-full skeleton" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-10 h-10 rounded-full skeleton" />
              <div className="w-10 h-10 rounded-full skeleton" />
            </div>
          </div>
          <div className="h-48 w-full rounded-[28px] skeleton mb-5" />
          <div className="grid grid-cols-2 gap-3 mb-7">
            <div className="h-12 rounded-full skeleton" />
            <div className="h-12 rounded-full skeleton" />
          </div>
          <div className="space-y-3">
            <div className="h-16 rounded-2xl skeleton" />
            <div className="h-16 rounded-2xl skeleton" />
            <div className="h-16 rounded-2xl skeleton" />
          </div>
          {seeding && (
            <p className="mt-6 text-center text-xs font-medium text-[#64748B]">
              Setting up your accounts...
            </p>
          )}
        </div>
      </div>
    )
  }

  return <>{children}</>
}