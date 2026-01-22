'use client'

import { useState } from 'react'
import { CreditCardManager } from '@/components/CreditCardManager'
import { Navigation } from '@/components/Navigation'
import { creditCards as initialCreditCards } from '@/lib/data'
import { CreditCard } from '@/types'

export default function CreditCardsPage() {
  const [creditCards, setCreditCards] = useState<CreditCard[]>(initialCreditCards)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="credit-cards" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CreditCardManager creditCards={creditCards} onUpdateCreditCards={setCreditCards} />
      </main>
    </div>
  )
}
