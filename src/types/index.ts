export interface Transaction {
  id: string
  description: string
  amount: number
  type: 'income' | 'expense'
  categoryId: string
  bankId?: string
  creditCardId?: string
  date: string
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  color: string
  icon: string
  type: 'income' | 'expense'
  createdAt: string
  updatedAt: string
}

export interface Budget {
  id: string
  categoryId: string
  bankId?: string
  amount: number
  spent: number
  period: 'monthly' | 'yearly'
  startDate: string
  endDate: string
  createdAt: string
  updatedAt: string
}

export interface Bank {
  id: string
  name: string
  type: 'checking' | 'savings' | 'investment'
  balance: number
  purpose?: string
  color: string
  createdAt: string
  updatedAt: string
}

export interface CreditCard {
  id: string
  name: string
  bankId: string
  limit: number
  currentBalance: number
  dueDate: number
  apr: number
  minimumPayment: number
  createdAt: string
  updatedAt: string
}

export interface FixedExpense {
  id: string
  name: string
  amount: number
  categoryId: string
  bankId?: string
  autoPayEnabled: boolean
  billingDay: number
  createdAt: string
  updatedAt: string
}

export interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: string
  priority: 'low' | 'medium' | 'high'
  recommendedBankId?: string
  monthlyContribution: number
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  totalIncome: number
  totalExpenses: number
  balance: number
  savingsRate: number
  recentTransactions: Transaction[]
  budgetProgress: (Budget & { category: Category })[]
  bankBalances: (Bank & { totalIncome: number; totalExpenses: number })[]
  creditCardUtilization: (CreditCard & { bank: Bank; utilizationRate: number })[]
}

export interface AIRecommendation {
  type: 'savings' | 'expense' | 'bank' | 'credit_card'
  title: string
  description: string
  action: string
  priority: 'low' | 'medium' | 'high'
  potentialSavings?: number
}
