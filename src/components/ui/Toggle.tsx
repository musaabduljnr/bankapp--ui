"use client"

import { forwardRef } from "react"

interface ToggleProps extends React.HTMLAttributes<HTMLButtonElement> {
  checked: boolean
  onChange: () => void
  size?: "sm" | "md"
  onColor?: string
}

const sizes = {
  sm: "w-8 h-4",
  md: "w-10 h-5",
}

const thumbSize = {
  sm: "w-3 h-3 top-0.5",
  md: "w-3 h-3 top-1",
}

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  ({ checked, onChange, size = "md", className = "", ...props }, ref) => (
    <button
      ref={ref}
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`
        relative rounded-full transition-colors duration-300 focus:outline-none
        ${sizes[size]}
        ${checked ? `bg-[#0A0D14]` : "bg-[#EEF0F3]"}
        ${className}
      `}
      {...props}
    >
      <span
        className={`absolute rounded-full bg-white shadow-sm transition-transform duration-300 ${thumbSize[size]} ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  )
)

Toggle.displayName = "Toggle"
