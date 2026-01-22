'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bank, Transaction } from '@/types'
import { formatDate } from '@/lib/utils'
import { useCurrency } from '@/contexts/CurrencyContext'
import { Building2, Wallet, PiggyBank, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface BankBalanceSummaryProps {
  banks: Bank[]
  transactions: Transaction[]
}

export function BankBalanceSummary({ banks, transactions }: BankBalanceSummaryProps) {
  const { formatCurrency } = useCurrency()
  
  const getBankIcon = (type: 'checking' | 'savings' | 'investment') => {
    switch (type) {
      case 'checking': return <Building2 className="h-5 w-5" />
      case 'savings': return <PiggyBank className="h-5 w-5" />
      case 'investment': return <TrendingUp className="h-5 w-5" />
      default: return <Wallet className="h-5 w-5" />
    }
  }

  const getBankTransactions = (bankId: string) => {
    return transactions.filter(t => t.bankId === bankId)
  }

  const getBankIncome = (bankId: string) => {
    return getBankTransactions(bankId)
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const getBankExpenses = (bankId: string) => {
    return getBankTransactions(bankId)
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const getTotalBalance = () => {
    return banks.reduce((total, bank) => total + bank.balance, 0)
  }

  const getTotalIncome = () => {
    return banks.reduce((total, bank) => total + getBankIncome(bank.id), 0)
  }

  const getTotalExpenses = () => {
    return banks.reduce((total, bank) => total + getBankExpenses(bank.id), 0)
  }

  const getBankTypeTotal = (type: 'checking' | 'savings' | 'investment') => {
    return banks
      .filter(bank => bank.type === type)
      .reduce((total, bank) => total + bank.balance, 0)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Bank Balance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Total Balance</p>
                  <p className="text-2xl font-bold text-blue-900">{formatCurrency(getTotalBalance())}</p>
                </div>
                <Wallet className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">Total Income</p>
                  <p className="text-2xl font-bold text-green-900">{formatCurrency(getTotalIncome())}</p>
                </div>
                <ArrowUpRight className="h-8 w-8 text-green-600" />
              </div>
            </div>
            
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium">Total Expenses</p>
                  <p className="text-2xl font-bold text-red-900">{formatCurrency(getTotalExpenses())}</p>
                </div>
                <ArrowDownRight className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {banks.map((bank) => {
              const income = getBankIncome(bank.id)
              const expenses = getBankExpenses(bank.id)
              const netFlow = income - expenses
              
              return (
                <div key={bank.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                        style={{ backgroundColor: bank.color }}
                      >
                        {getBankIcon(bank.type)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{bank.name}</h4>
                        <p className="text-sm text-gray-500 capitalize">{bank.type}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Balance</span>
                      <span className="font-semibold text-lg">{formatCurrency(bank.balance)}</span>
                    </div>
                    
                    {bank.purpose && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Purpose</span>
                        <span className="text-sm font-medium bg-gray-100 px-2 py-1 rounded">{bank.purpose}</span>
                      </div>
                    )}

                    <div className="border-t pt-3 space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-green-600">Income</span>
                        <span className="font-medium text-green-600">+{formatCurrency(income)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-red-600">Expenses</span>
                        <span className="font-medium text-red-600">-{formatCurrency(expenses)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm pt-2 border-t">
                        <span className="font-medium">Net Flow</span>
                        <span className={`font-bold ${netFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {netFlow >= 0 ? '+' : ''}{formatCurrency(netFlow)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-3">Account Type Summary</h4>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="flex justify-between items-center">
                <span className="flex items-center">
                  <Building2 className="h-4 w-4 mr-2 text-blue-600" />
                  Checking Accounts
                </span>
                <span className="font-semibold">{formatCurrency(getBankTypeTotal('checking'))}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="flex items-center">
                  <PiggyBank className="h-4 w-4 mr-2 text-green-600" />
                  Savings Accounts
                </span>
                <span className="font-semibold">{formatCurrency(getBankTypeTotal('savings'))}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2 text-purple-600" />
                  Investment Accounts
                </span>
                <span className="font-semibold">{formatCurrency(getBankTypeTotal('investment'))}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
