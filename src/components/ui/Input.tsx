"use client"

import { forwardRef } from "react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  prefix?: string
  error?: string
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, prefix, error, fullWidth = true, className = "", ...props }, ref) => (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-xs font-semibold text-[#64748b] mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#012169] font-medium">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          className={`
            w-full bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl
            text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20
            ${prefix ? "pl-10" : "pl-4"} pr-4 py-3
            ${error ? "border-[#E31837]" : ""}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-[11px] text-[#E31837] mt-1">{error}</p>
        )}
      </div>
    </div>
  )
)

Input.displayName = "Input"
