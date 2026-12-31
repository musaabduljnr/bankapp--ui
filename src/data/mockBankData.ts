export type AccountType = "checking" | "savings" | "credit_card"

export interface Transaction {
  id: string
  date: string
  merchant: string
  category: string
  amount: number
  type: "debit" | "credit"
  status: "completed" | "pending"
  icon: string
}

export interface Account {
  id: string
  name: string
  type: AccountType
  lastFour: string
  balance: number
  currency: string
  availableCredit?: number
  creditLimit?: number
  hidden: boolean
}

export interface Contact {
  id: string
  name: string
  avatar: string
  recentAmount?: number
}

export interface Card {
  id: string
  type: "debit" | "credit"
  lastFour: string
  cardNumber: string
  expiry: string
  cvv: string
  cardholderName: string
  balance: number
  creditLimit?: number
  availableCredit?: number
  dailyLimit: number
  isLocked: boolean
  internationalEnabled: boolean
  onlineEnabled: boolean
}

export const USER = {
  name: "Alex Rivera",
  email: "alex.rivera@email.com",
  memberSince: "2018",
  avatar: "https://ui-avatars.com/api/?name=Alex+Rivera&background=012169&color=fff",
}

export const ACCOUNTS: Account[] = [
  {
    id: "acc-1",
    name: "Advantage Plus Banking",
    type: "checking",
    lastFour: "4821",
    balance: 4_832.15,
    currency: "USD",
    hidden: false,
  },
  {
    id: "acc-2",
    name: "Advantage Savings",
    type: "savings",
    lastFour: "9014",
    balance: 12_450.00,
    currency: "USD",
    hidden: false,
  },
  {
    id: "acc-3",
    name: "Customized Cash Rewards",
    type: "credit_card",
    lastFour: "3319",
    balance: 1_247.83,
    currency: "USD",
    availableCredit: 7_752.17,
    creditLimit: 9_000,
    hidden: false,
  },
]

export const TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    date: "Dec 31",
    merchant: "Whole Foods Market",
    category: "Groceries",
    amount: 67.43,
    type: "debit",
    status: "completed",
    icon: "🍎",
  },
  {
    id: "tx-2",
    date: "Dec 30",
    merchant: "Netflix",
    category: "Entertainment",
    amount: 15.99,
    type: "debit",
    status: "completed",
    icon: "🎬",
  },
  {
    id: "tx-3",
    date: "Dec 29",
    merchant: "Direct Deposit",
    category: "Income",
    amount: 3_200.00,
    type: "credit",
    status: "completed",
    icon: "💼",
  },
  {
    id: "tx-4",
    date: "Dec 28",
    merchant: "Shell Gas Station",
    category: "Transportation",
    amount: 48.20,
    type: "debit",
    status: "completed",
    icon: "⛽",
  },
  {
    id: "tx-5",
    date: "Dec 27",
    merchant: "Starbucks",
    category: "Dining",
    amount: 6.50,
    type: "debit",
    status: "completed",
    icon: "☕",
  },
  {
    id: "tx-6",
    date: "Dec 26",
    merchant: "Amazon",
    category: "Shopping",
    amount: 89.99,
    type: "debit",
    status: "completed",
    icon: "📦",
  },
  {
    id: "tx-7",
    date: "Dec 24",
    merchant: "Payroll",
    category: "Income",
    amount: 3_200.00,
    type: "credit",
    status: "completed",
    icon: "💰",
  },
]

export const CONTACTS: Contact[] = [
  { id: "c-1", name: "Sarah Chen", avatar: "👩‍💼", recentAmount: 250.00 },
  { id: "c-2", name: "Marcus Johnson", avatar: "👨‍💻", recentAmount: 125.50 },
  { id: "c-3", name: "Elena Rodriguez", avatar: "👩‍⚕️", recentAmount: 420.00 },
  { id: "c-4", name: "David Kim", avatar: "👨‍🏫", recentAmount: 75.00 },
]

export const CARDS: Card[] = [
  {
    id: "card-1",
    type: "debit",
    lastFour: "4821",
    cardNumber: "4821 1234 5678 9012",
    expiry: "12/28",
    cvv: "123",
    cardholderName: "ALEX RIVERA",
    balance: 4_832.15,
    dailyLimit: 1_000,
    isLocked: false,
    internationalEnabled: true,
    onlineEnabled: true,
  },
  {
    id: "card-2",
    type: "credit",
    lastFour: "3319",
    cardNumber: "5500 3319 7744 8822",
    expiry: "06/27",
    cvv: "456",
    cardholderName: "ALEX RIVERA",
    balance: 1_247.83,
    creditLimit: 9_000,
    availableCredit: 7_752.17,
    dailyLimit: 2_500,
    isLocked: false,
    internationalEnabled: false,
    onlineEnabled: true,
  },
]

export type TabId = "accounts" | "transfer" | "deposit" | "cards" | "menu"

export const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "accounts", label: "Accounts", icon: "LayoutGrid" },
  { id: "transfer", label: "Transfer", icon: "Send" },
  { id: "deposit", label: "Deposit", icon: "Scan" },
  { id: "cards", label: "Cards", icon: "CreditCard" },
  { id: "menu", label: "Menu", icon: "MoreHorizontal" },
]
