'use client'

import { DashboardStats } from '@/components/DashboardStats'
import { RecentTransactions } from '@/components/RecentTransactions'
import { BudgetProgress } from '@/components/BudgetProgress'
import { SpendingChart } from '@/components/SpendingChart'
import { BankBalanceSummary } from '@/components/BankBalanceSummary'
import { Navigation } from '@/components/Navigation'
import { transactions, budgets, categories, banks } from '@/lib/data'

export default function Home() {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const balance = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0

  const budgetsWithCategories = budgets.map(budget => ({
    ...budget,
    category: categories.find(cat => cat.id === budget.categoryId)!
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="dashboard" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <DashboardStats
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
            balance={balance}
            savingsRate={savingsRate}
          />

          <BankBalanceSummary banks={banks} transactions={transactions} />

          <div className="grid gap-8 lg:grid-cols-2">
            <RecentTransactions transactions={transactions} />
            <BudgetProgress budgets={budgetsWithCategories} />
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <SpendingChart transactions={transactions} />
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a href="/transactions" className="block">
                  <div className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer">
                    <div className="font-medium text-blue-900">Add Transaction</div>
                    <div className="text-sm text-blue-700">Record income or expense</div>
                  </div>
                </a>
                <a href="/ai-assistant" className="block">
                  <div className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer">
                    <div className="font-medium text-purple-900">AI Financial Assistant</div>
                    <div className="text-sm text-purple-700">Get personalized savings recommendations</div>
                  </div>
                </a>
                <a href="/banks" className="block">
                  <div className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors cursor-pointer">
                    <div className="font-medium text-green-900">Manage Banks</div>
                    <div className="text-sm text-green-700">View balances and assign purposes</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
