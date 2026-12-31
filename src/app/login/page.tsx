"use client"

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/lib/auth'

export default function LoginPage() {
  const router = useRouter()
  const [redirectTo, setRedirectTo] = useState<string>('/')
  const { signUp, signIn, seedDemoData } = useAuth()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      setRedirectTo(params.get('redirect') || '/')
    }
  }, [])
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (isSignUp && !fullName.trim()) {
      setError('Please enter your full name')
      return
    }

    setLoading(true)

    try {
      if (isSignUp) {
        const { error } = await signUp(email, password, fullName)
        if (error) throw error
        setSuccess('Account created! Please check your email to verify, then sign in.')
        setIsSignUp(false)
        setEmail('')
        setPassword('')
        setFullName('')
      } else {
        const { error } = await signIn(email, password)
        if (error) throw error
        router.push(redirectTo)
        router.refresh()
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoFill = () => {
    setEmail('demo@example.com')
    setPassword('demo1234')
    if (isSignUp) setFullName('Demo User')
  }

  const handleSeedDemo = async () => {
    setLoading(true)
    setError(null)
    try {
      const { error } = await seedDemoData()
      if (error) throw error
      router.push('/')
      router.refresh()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to seed demo data'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col h-screen">
        <header className="px-5 pt-4 pb-2">
          <Link
            href="/"
            className="w-8 h-8 rounded-2xl bg-[#F4F6F9] flex items-center justify-center text-[#012169] hover:bg-[#E2E8F0] transition-colors"
          >
            <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <h1 className="text-lg font-bold text-[#012169]">{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pb-24 scroller">
          <div className="mt-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#012169] flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
              B
            </div>
            <h2 className="text-xl font-bold text-[#012169] mb-2">BoA Mobile Banking</h2>
            <p className="text-[#64748b]">Secure, modern banking at your fingertips</p>
          </div>

          {/* Demo notice */}
          <div className="mt-6 mb-4 p-3 bg-[#FFF3E0] border border-[#FFE0B2] rounded-xl">
            <p className="text-xs text-[#E65100] text-center">
              <strong>Demo Mode:</strong> Use the "Demo Quick Fill" button below for instant access, or create a real account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-[#64748b] mb-2">Full Name</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-9 pr-4 py-3 bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20"
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-4 py-3 bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20"
                  autoComplete={isSignUp ? 'email' : 'username'}
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-12 py-3 bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#012169]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#E31837] text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-2 p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-[#10B981] text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all disabled:opacity-50 tap:scale-95 active:scale-95 ${
                loading
                  ? 'bg-[#E2E8F0] cursor-not-allowed'
                  : 'bg-[#012169] hover:bg-[#001a52] shadow-md'
              }`}
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleDemoFill}
              className="w-full px-4 py-3 rounded-2xl text-base font-medium text-[#012169] bg-white border border-[#E2E8F0] hover:bg-[#F4F6F9] transition-all tap:scale-95 active:scale-95"
            >
              Demo Quick Fill
            </button>
          </div>

          {!isSignUp && (
            <>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleSeedDemo}
                  disabled={loading}
                  className="w-full px-4 py-3 rounded-2xl text-base font-medium text-[#10B981] bg-white border border-[#A7F3D0] hover:bg-[#ECFDF5] transition-all tap:scale-95 active:scale-95"
                >
                  {loading ? 'Seeding...' : 'Seed Demo Data (after sign in)'}
                </button>
              </div>
              <p className="mt-6 text-center text-sm text-[#64748b]">
                Don't have an account?{' '}
                <button
                  onClick={() => setIsSignUp(true)}
                  className="text-[#012169] font-semibold hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </>
          )}

          {isSignUp && (
            <p className="mt-6 text-center text-sm text-[#64748b]">
              Already have an account?{' '}
              <button
                onClick={() => setIsSignUp(false)}
                className="text-[#012169] font-semibold hover:underline"
              >
                Sign In
              </button>
            </p>
          )}

          <div className="mt-8 text-center text-[11px] text-[#64748b]">
            <p>By continuing, you agree to our</p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <Link href="#" className="text-[#012169] hover:underline">Terms of Service</Link>
              <span className="text-[#E2E8F0]">•</span>
              <Link href="#" className="text-[#012169] hover:underline">Privacy Policy</Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}