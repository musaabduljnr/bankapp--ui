"use client"

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, User as UserIcon, AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { formatAuthError } from '@/lib/format'

export default function LoginPage() {
  const router = useRouter()
  const [redirectTo, setRedirectTo] = useState<string>('/dashboard')
  const [demoContext, setDemoContext] = useState(false)
  const [showDemoHelp, setShowDemoHelp] = useState(false)
  const { user, signUp, signIn, seedDemoData } = useAuth()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const requested = params.get('redirect') || '/dashboard'
      setRedirectTo(requested.startsWith('/') ? requested : '/dashboard')
      const isDemo = params.get('demo') === 'true'
      setDemoContext(isDemo)
      if (isDemo) setShowDemoHelp(true)
    }
  }, [])

  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const trimmedEmail = email.trim()
    if (!validateEmail(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    if (isSignUp && !fullName.trim()) {
      setError('Please enter your full name.')
      return
    }

    setLoading(true)

    try {
      if (isSignUp) {
        const { error: signUpError, needsEmailConfirmation } = await signUp(
          trimmedEmail,
          password,
          fullName.trim()
        )
        if (signUpError) throw signUpError

        if (needsEmailConfirmation) {
          setSuccess('Account created! Please check your email to verify, then sign in.')
          setIsSignUp(false)
          setPassword('')
          setFullName('')
        } else {
          router.replace(redirectTo)
          router.refresh()
        }
      } else {
        const { error: signInError } = await signIn(trimmedEmail, password)
        if (signInError) throw signInError
        router.replace(redirectTo)
        router.refresh()
      }
    } catch (err: unknown) {
      setError(formatAuthError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleSeedDemo = async () => {
    if (!user) {
      setError('Please sign in first. Demo accounts are automatically created on your first login.')
      return
    }
    setSeeding(true)
    setError(null)
    setSuccess(null)
    try {
      const { error: seedError } = await seedDemoData()
      if (seedError) throw seedError
      router.replace('/dashboard')
      router.refresh()
    } catch (err: unknown) {
      setError(formatAuthError(err))
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F5F7FA] safe-area-top safe-area-bottom">
      <div className="device-frame flex flex-col">
        <header className="px-5 pt-5 pb-4 bg-white border-b border-[#EEF0F3]">
          <div className="grid grid-cols-[40px_1fr_40px] items-center">
            <Link
              href="/"
              className="w-10 h-10 rounded-full bg-[#F5F7FA] flex items-center justify-center text-[#0A0D14] hover:bg-[#EEF0F3] transition-colors tap-active"
              aria-label="Back to home"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-lg font-bold tracking-tight text-[#0A0D14] text-center">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <span />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 pt-5 pb-16 scroller">
          <div className="mt-6 mb-6 text-center">
            <div className="w-20 h-20 rounded-full bg-[#0A0D14] flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
              B
            </div>
            <h2 className="text-xl font-bold text-[#0A0D14] mb-1">BoA Mobile Banking</h2>
            <p className="text-sm text-[#64748B]">Secure, modern banking at your fingertips</p>
          </div>

          {demoContext && (
            <div className="mb-5 rounded-xl border border-[#A7F3D0] bg-[#E6F9F1] p-3 text-center text-xs text-[#007A54]">
              Create a test account or sign in — sample accounts are initialized automatically on first login.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-2">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full pl-9 pr-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-4 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  autoComplete={isSignUp ? 'email' : 'username'}
                  autoCapitalize="none"
                  autoCorrect="off"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-12 py-3 bg-[#F5F7FA] border border-[#EEF0F3] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0A0D14]/20"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A0D14]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#E53935] text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-start gap-2 p-3 bg-[#E6F9F1] border border-[#A7F3D0] rounded-xl text-[#007A54] text-sm"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-4 py-4 rounded-2xl text-base font-semibold text-white transition-all active:scale-[0.98] disabled:opacity-60 ${
                loading
                  ? 'bg-[#64748B] cursor-not-allowed'
                  : 'bg-[#0A0D14] hover:bg-[#1F2937] shadow-md'
              }`}
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => {
                setIsSignUp((prev) => !prev)
                setError(null)
                setSuccess(null)
              }}
              className="text-[#0A0D14] font-semibold hover:underline"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>

          {/* Deliberate disclosure for optional demo data initialization */}
          <div className="mt-6 border-t border-[#EEF0F3] pt-4 text-center">
            <button
              type="button"
              onClick={() => setShowDemoHelp((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#0A0D14]"
            >
              Exploring with a demo account?
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showDemoHelp ? 'rotate-180' : ''}`}
              />
            </button>
            {showDemoHelp && (
              <div className="mt-3 rounded-xl bg-[#F5F7FA] border border-[#EEF0F3] p-3 text-left text-xs text-[#64748B] space-y-2">
                <p>
                  Sign up with any email address and sign in — sample checking, savings, and credit
                  accounts are initialized automatically on your first visit.
                </p>
                {user && (
                  <button
                    type="button"
                    onClick={handleSeedDemo}
                    disabled={seeding}
                    className="w-full mt-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#007A54] bg-white border border-[#A7F3D0] hover:bg-[#E6F9F1] transition-colors disabled:opacity-60"
                  >
                    {seeding ? 'Initializing...' : 'Initialize Demo Data for Current Account'}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 text-center text-[11px] text-[#64748B]">
            <p>By continuing, you agree to our</p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <Link href="#" className="text-[#0A0D14] hover:underline">Terms of Service</Link>
              <span className="text-[#EEF0F3]">•</span>
              <Link href="#" className="text-[#0A0D14] hover:underline">Privacy Policy</Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}