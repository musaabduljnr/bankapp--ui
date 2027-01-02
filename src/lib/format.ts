// Safe formatting, date parsing (iOS Safari compatible), and network retry helpers

/**
 * Safely parses Postgres / ISO timestamp strings on iOS Safari / WebKit.
 * Safari returns Invalid Date for "YYYY-MM-DD HH:mm:ss+00" (space separator)
 * or bare "+00" timezone offsets without ":00".
 */
export function parseSafeDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value

  let normalized = value.trim()
  if (!normalized) return null

  // Replace space between date and time with "T" for Safari
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(normalized)) {
    normalized = normalized.replace(" ", "T")
  }

  // Normalize "+00" / "-05" offsets to "+00:00" / "-05:00"
  if (/[+-]\d{2}$/.test(normalized)) {
    normalized = `${normalized}:00`
  }

  const parsed = new Date(normalized)
  if (!isNaN(parsed.getTime())) {
    return parsed
  }

  // Fallback for date-only strings "YYYY-MM-DD"
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(normalized)
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1])
    const month = Number(dateOnlyMatch[2]) - 1
    const day = Number(dateOnlyMatch[3])
    const fallback = new Date(year, month, day)
    return isNaN(fallback.getTime()) ? null : fallback
  }

  return null
}

export function formatTransactionDate(value: string | null | undefined): string {
  const date = parseSafeDate(value)
  if (!date) return "Recent"

  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  const diffDays = Math.round((startOfToday - startOfDate) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Yesterday"

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export function formatMemberSince(value: string | null | undefined): string {
  const date = parseSafeDate(value)
  if (!date) return "Recently joined"
  return String(date.getFullYear())
}

export function formatCurrency(amount: number): string {
  const numeric = Number.isFinite(amount) ? amount : 0
  return numeric.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatCategoryLabel(category: string | null | undefined): string {
  if (!category) return "General"
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/_/g, " ")
}

const CATEGORY_ICONS: Record<string, string> = {
  income: "💼",
  transfer: "↔",
  deposit: "⬇️",
  bills: "🧾",
  shopping: "🛍️",
  food: "🍔",
  dining: "☕",
  groceries: "🍎",
  transportation: "⛽",
  entertainment: "🎬",
}

export function getCategoryIcon(category: string | null | undefined): string {
  if (!category) return "💳"
  return CATEGORY_ICONS[category.toLowerCase()] ?? "💳"
}

export function getInitials(name: string | null | undefined, email?: string | null): string {
  const source = (name && name.trim()) || (email && email.split("@")[0]) || "U"
  const parts = source
    .replace(/[._-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

/**
 * Retries an async operation with brief linear/exponential backoff
 * so flaky mobile networks (high latency or transient packet drops) recover gracefully.
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: { retries?: number; delayMs?: number } = {}
): Promise<T> {
  const { retries = 2, delayMs = 600 } = options
  let lastError: unknown

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await operation()
    } catch (err) {
      lastError = err
      if (attempt === retries) break

      // Do not retry non-transient auth/permission errors
      const msg = err instanceof Error ? err.message.toLowerCase() : ""
      if (
        msg.includes("jwt") ||
        msg.includes("invalid login") ||
        msg.includes("permission denied") ||
        msg.includes("row-level security")
      ) {
        break
      }

      const waitMs = delayMs * Math.pow(2, attempt)
      await new Promise((resolve) => setTimeout(resolve, waitMs))
    }
  }

  throw lastError
}

export function formatAuthError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error || "An unexpected error occurred")
  const lower = raw.toLowerCase()

  if (lower.includes("invalid login credentials")) {
    return "Invalid email or password. Please check your credentials and try again."
  }
  if (lower.includes("email not confirmed")) {
    return "Please verify your email address before signing in. Check your inbox (and spam folder)."
  }
  if (lower.includes("rate limit") || lower.includes("over_request_rate_limit") || lower.includes("for security purposes")) {
    return "Too many attempts. Please wait a moment before trying again."
  }
  if (lower.includes("user already registered") || lower.includes("already been registered")) {
    return "An account with this email already exists. Try signing in instead."
  }
  if (lower.includes("timed out") || lower.includes("abort") || lower.includes("failed to fetch") || lower.includes("networkerror")) {
    return "Connection timed out or network is unreachable. Please check your internet connection and retry."
  }
  if (lower.includes("missing supabase environment variables")) {
    return "App configuration error: Supabase environment variables are missing."
  }
  return raw
}
