'use client'

import { useState } from 'react'
import { TransactionList } from '@/components/TransactionList'
import { Navigation } from '@/components/Navigation'
import { transactions as initialTransactions } from '@/lib/data'
import { Transaction } from '@/types'

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="transactions" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TransactionList 
          transactions={transactions} 
          onUpdateTransactions={setTransactions}
        />
      </main>
    </div>
  )
}
