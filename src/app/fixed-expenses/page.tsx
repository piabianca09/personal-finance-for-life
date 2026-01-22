'use client'

import { useState } from 'react'
import { FixedExpenseManager } from '@/components/FixedExpenseManager'
import { Navigation } from '@/components/Navigation'
import { fixedExpenses as initialFixedExpenses } from '@/lib/data'
import { FixedExpense } from '@/types'

export default function FixedExpensesPage() {
  const [fixedExpenses, setFixedExpenses] = useState<FixedExpense[]>(initialFixedExpenses)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="fixed-expenses" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FixedExpenseManager fixedExpenses={fixedExpenses} onUpdateFixedExpenses={setFixedExpenses} />
      </main>
    </div>
  )
}
