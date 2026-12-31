"use client"

import { forwardRef } from "react"

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  fullWidth?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, fullWidth = true, className = "", ...props }, ref) => (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-xs font-semibold text-[#64748b] mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          className={`
            w-full bg-[#F4F6F9] border border-[#E2E8F0] rounded-xl
            text-sm focus:outline-none focus:ring-2 focus:ring-[#012169]/20
            pl-4 pr-10 py-3 appearance-none
            ${className}
          `}
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] pointer-events-none">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  )
)

Select.displayName = "Select"
