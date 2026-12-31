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
  primary: "bg-[#0A0D14] hover:bg-[#1F2937] text-white",
  secondary: "bg-[#00A86B] hover:bg-[#008F5B] text-white",
  outline: "bg-white border border-[#EEF0F3] text-[#64748B] hover:bg-[#F5F7FA]",
  ghost: "bg-[#F5F7FA] text-[#0A0D14] hover:bg-[#EEF0F3]",
  danger: "bg-[#FEECEC] text-[#E53935] border border-[#FDD5D5] hover:bg-[#FDDDDD]",
}

const sizes = {
  sm: "px-3 py-2 rounded-full text-sm",
  md: "px-5 py-3 rounded-full text-base",
  lg: "px-5 py-4 rounded-full text-base",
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
        font-semibold transition-all duration-200 active:scale-[0.98]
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
