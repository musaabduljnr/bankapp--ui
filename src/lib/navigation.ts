export type TabId = "dashboard" | "transfer" | "deposit" | "cards" | "menu"

export const NAV_TABS: { id: TabId; label: string; icon: string; href: string }[] = [
  { id: "dashboard", label: "Accounts", icon: "LayoutGrid", href: "/dashboard" },
  { id: "transfer", label: "Transfer", icon: "Send", href: "/transfer" },
  { id: "deposit", label: "Deposit", icon: "Scan", href: "/deposit" },
  { id: "cards", label: "Cards", icon: "CreditCard", href: "/cards" },
  { id: "menu", label: "Menu", icon: "MoreHorizontal", href: "/menu" },
]
