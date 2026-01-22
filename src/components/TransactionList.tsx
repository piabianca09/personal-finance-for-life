'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Transaction, Category } from '@/types'
import { formatDate } from '@/lib/utils'
import { useCurrency } from '@/contexts/CurrencyContext'
import { categories } from '@/lib/data'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { AddTransactionDialog } from './AddTransactionDialog'

interface TransactionListProps {
  transactions: Transaction[]
  onUpdateTransactions: (transactions: Transaction[]) => void
}

export function TransactionList({ transactions, onUpdateTransactions }: TransactionListProps) {
  const { formatCurrency } = useCurrency()
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const getCategory = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)
  }

  const handleAddTransaction = (newTransaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    const transaction: Transaction = {
      ...newTransaction,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    onUpdateTransactions([...transactions, transaction].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }

  const handleDeleteTransaction = (id: string) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      onUpdateTransactions(transactions.filter(t => t.id !== id))
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Transactions</CardTitle>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No transactions yet. Add your first transaction!</p>
            ) : (
              transactions.map((transaction) => {
                const category = getCategory(transaction.categoryId)
                return (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{category?.icon}</div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-500">{formatDate(transaction.date)} • {category?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className={`font-semibold ${
                        transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="icon">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteTransaction(transaction.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      {showAddDialog && (
        <AddTransactionDialog
          onAddTransaction={handleAddTransaction}
          onClose={() => setShowAddDialog(false)}
        />
      )}
    </>
  )
}
