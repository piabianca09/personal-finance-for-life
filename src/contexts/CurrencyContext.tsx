'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export type Currency = 'USD' | 'PHP'

interface CurrencyContextType {
  currency: Currency
  setCurrency: (currency: Currency) => void
  convertAmount: (amount: number, from?: Currency) => number
  formatCurrency: (amount: number, from?: Currency) => string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

const EXCHANGE_RATES = {
  USD: 1,
  PHP: 58.5, // 1 USD = 58.5 PHP (approximate rate)
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD')

  const convertAmount = (amount: number, from: Currency = 'USD'): number => {
    if (from === currency) return amount
    return (amount * EXCHANGE_RATES[currency]) / EXCHANGE_RATES[from]
  }

  const formatCurrency = (amount: number, from: Currency = 'USD'): string => {
    const convertedAmount = convertAmount(amount, from)
    
    if (currency === 'PHP') {
      return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(convertedAmount)
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(convertedAmount)
  }

  return (
    <CurrencyContext.Provider value={{
      currency,
      setCurrency,
      convertAmount,
      formatCurrency,
    }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}
