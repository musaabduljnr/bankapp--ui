"use client"

import { forwardRef } from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"
  size?: "sm" | "md" | "lg"
  fullWidth?: boolean
  loading?: boolean
  disabled?: boolean
}

const variants = {
  primary: "bg-[#012169] hover:bg-[#001a52] text-white shadow-sm",
  secondary: "bg-[#E31837] hover:bg-[#c91530] text-white shadow-md",
  outline: "bg-white border border-[#E2E8F0] text-[#64748b] hover:bg-[#F4F6F9]",
  ghost: "bg-[#F4F6F9] text-[#012169] hover:bg-[#E2E8F0]",
  danger: "bg-[#FEF2F2] text-[#E31837] border border-[#FECACA] hover:bg-[#FEE2E2]",
}

const sizes = {
  sm: "px-3 py-2 rounded-xl text-sm",
  md: "px-4 py-3 rounded-xl text-base",
  lg: "px-4 py-4 rounded-2xl text-base",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = "primary",
    size = "md",
    fullWidth = false,
    loading = false,
    disabled = false,
    className = "",
    children,
    ...props
  }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        flex items-center justify-center gap-2
        font-medium transition-all duration-200 tap:scale-95 active:scale-95
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg
          className="w-4 h-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  )
)

Button.displayName = "Button"
