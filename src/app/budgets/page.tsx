'use client'

import { useState } from 'react'
import { BudgetManager } from '@/components/BudgetManager'
import { Navigation } from '@/components/Navigation'
import { budgets as initialBudgets } from '@/lib/data'
import { Budget } from '@/types'

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="budgets" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BudgetManager 
          budgets={budgets} 
          onUpdateBudgets={setBudgets}
        />
      </main>
    </div>
  )
}
