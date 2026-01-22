'use client'

import { useState } from 'react'
import { BankManager } from '@/components/BankManager'
import { BankBalanceSummary } from '@/components/BankBalanceSummary'
import { Navigation } from '@/components/Navigation'
import { banks as initialBanks, transactions } from '@/lib/data'
import { Bank } from '@/types'

export default function BanksPage() {
  const [banks, setBanks] = useState<Bank[]>(initialBanks)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="banks" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <BankBalanceSummary banks={banks} transactions={transactions} />
        <BankManager banks={banks} onUpdateBanks={setBanks} />
      </main>
    </div>
  )
}
