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
        <label className="block text-xs font-semibold text-[#64748B] mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0A0D14] font-medium">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          className={`
            w-full bg-[#F5F7FA] border border-[#EEF0F3] rounded-2xl
            text-sm focus:outline-none focus:ring-2 focus:ring-[#00A86B]/20
            ${prefix ? "pl-10" : "pl-4"} pr-4 py-3.5
            ${error ? "border-[#E53935]" : ""}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-[11px] text-[#E53935] mt-1">{error}</p>
        )}
      </div>
    </div>
  )
)

Input.displayName = "Input"
