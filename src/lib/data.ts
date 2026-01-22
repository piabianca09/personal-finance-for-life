import { Transaction, Category, Budget, Bank, CreditCard, FixedExpense, SavingsGoal } from '@/types'

export const categories: Category[] = [
  { id: '1', name: 'Salary', color: '#10b981', icon: '💼', type: 'income', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Freelance', color: '#3b82f6', icon: '💻', type: 'income', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', name: 'Investments', color: '#8b5cf6', icon: '📈', type: 'income', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', name: 'Food & Dining', color: '#ef4444', icon: '🍔', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '5', name: 'Transportation', color: '#f59e0b', icon: '🚗', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '6', name: 'Shopping', color: '#ec4899', icon: '🛍️', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '7', name: 'Entertainment', color: '#06b6d4', icon: '🎮', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '8', name: 'Bills & Utilities', color: '#84cc16', icon: '💡', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '9', name: 'Healthcare', color: '#f97316', icon: '🏥', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '10', name: 'Other', color: '#6b7280', icon: '📝', type: 'expense', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const banks: Bank[] = [
  { id: '1', name: 'Chase Checking', type: 'checking', balance: 5000, purpose: 'Daily Expenses', color: '#1e40af', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Bank of America Savings', type: 'savings', balance: 15000, purpose: 'Emergency Fund', color: '#166534', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', name: 'Ally Investment', type: 'investment', balance: 25000, purpose: 'Long-term Growth', color: '#7c3aed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', name: 'Wells Fargo Travel', type: 'savings', balance: 3000, purpose: 'Travel Fund', color: '#dc2626', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const creditCards: CreditCard[] = [
  { id: '1', name: 'Chase Sapphire', bankId: '1', limit: 10000, currentBalance: 2500, dueDate: 15, apr: 18.99, minimumPayment: 75, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Amazon Prime Card', bankId: '1', limit: 5000, currentBalance: 800, dueDate: 20, apr: 22.99, minimumPayment: 25, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const fixedExpenses: FixedExpense[] = [
  { id: '1', name: 'Rent', amount: 2000, categoryId: '10', bankId: '1', autoPayEnabled: true, billingDay: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Internet', amount: 80, categoryId: '8', bankId: '1', autoPayEnabled: true, billingDay: 5, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', name: 'Electricity', amount: 120, categoryId: '8', bankId: '1', autoPayEnabled: true, billingDay: 10, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', name: 'Netflix', amount: 15, categoryId: '7', bankId: '1', autoPayEnabled: true, billingDay: 8, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const savingsGoals: SavingsGoal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 20000, currentAmount: 15000, targetDate: '2025-12-31', priority: 'high', recommendedBankId: '2', monthlyContribution: 416, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'Vacation to Japan', targetAmount: 8000, currentAmount: 3000, targetDate: '2026-03-31', priority: 'medium', recommendedBankId: '4', monthlyContribution: 357, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const transactions: Transaction[] = [
  { id: '1', description: 'Monthly Salary', amount: 5000, type: 'income', categoryId: '1', bankId: '1', date: '2024-01-01', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', description: 'Freelance Project', amount: 1200, type: 'income', categoryId: '2', bankId: '1', date: '2024-01-05', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', description: 'Grocery Shopping', amount: 150, type: 'expense', categoryId: '4', bankId: '1', creditCardId: '1', date: '2024-01-02', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', description: 'Gas Station', amount: 60, type: 'expense', categoryId: '5', bankId: '1', date: '2024-01-03', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '5', description: 'Restaurant', amount: 85, type: 'expense', categoryId: '4', bankId: '1', creditCardId: '1', date: '2024-01-04', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '6', description: 'New Laptop', amount: 1200, type: 'expense', categoryId: '6', bankId: '1', creditCardId: '2', date: '2024-01-06', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '7', description: 'Netflix Subscription', amount: 15, type: 'expense', categoryId: '7', bankId: '1', date: '2024-01-07', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '8', description: 'Electric Bill', amount: 120, type: 'expense', categoryId: '8', bankId: '1', date: '2024-01-08', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

export const budgets: Budget[] = [
  { id: '1', categoryId: '4', bankId: '1', amount: 500, spent: 235, period: 'monthly', startDate: '2024-01-01', endDate: '2024-01-31', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', categoryId: '5', bankId: '1', amount: 200, spent: 60, period: 'monthly', startDate: '2024-01-01', endDate: '2024-01-31', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', categoryId: '6', bankId: '1', amount: 300, spent: 1200, period: 'monthly', startDate: '2024-01-01', endDate: '2024-01-31', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '4', categoryId: '7', bankId: '1', amount: 100, spent: 15, period: 'monthly', startDate: '2024-01-01', endDate: '2024-01-31', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '5', categoryId: '8', bankId: '1', amount: 250, spent: 120, period: 'monthly', startDate: '2024-01-01', endDate: '2024-01-31', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]
