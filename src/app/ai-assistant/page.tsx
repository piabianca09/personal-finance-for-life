'use client'

import { AIFinancialAssistant } from '@/components/AIFinancialAssistant'
import { Navigation } from '@/components/Navigation'
import { banks, transactions, savingsGoals } from '@/lib/data'

export default function AIAssistantPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="ai-assistant" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AIFinancialAssistant banks={banks} transactions={transactions} savingsGoals={savingsGoals} />
      </main>
    </div>
  )
}
