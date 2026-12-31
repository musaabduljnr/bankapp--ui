"use client"

interface TabProps {
  id: string
  label: string
}

interface TabGroupProps {
  tabs: TabProps[]
  active: string
  onChange: (id: string) => void
}

export function TabGroup({ tabs, active, onChange }: TabGroupProps) {
  return (
    <div className="flex gap-1">
      {tabs.map((tab) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all ${
              isActive
                ? "bg-[#012169] text-white shadow-sm"
                : "bg-white text-[#64748b] border border-[#E2E8F0]"
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
