'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FixedExpense, Category } from '@/types'
import { useCurrency } from '@/contexts/CurrencyContext'
import { fixedExpenses as initialFixedExpenses, categories, banks } from '@/lib/data'
import { Edit2, Trash2, Plus, Calendar, DollarSign, ToggleLeft, ToggleRight } from 'lucide-react'

interface FixedExpenseManagerProps {
  fixedExpenses: FixedExpense[]
  onUpdateFixedExpenses: (fixedExpenses: FixedExpense[]) => void
}

export function FixedExpenseManager({ fixedExpenses, onUpdateFixedExpenses }: FixedExpenseManagerProps) {
  const { formatCurrency } = useCurrency()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState<FixedExpense | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    categoryId: '',
    bankId: '',
    autoPayEnabled: false,
    billingDay: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.amount || !formData.categoryId || !formData.billingDay) {
      alert('Please fill in all required fields')
      return
    }

    if (editingExpense) {
      onUpdateFixedExpenses(fixedExpenses.map(expense => 
        expense.id === editingExpense.id 
          ? {
              ...expense,
              name: formData.name,
              amount: parseFloat(formData.amount),
              categoryId: formData.categoryId,
              bankId: formData.bankId || undefined,
              autoPayEnabled: formData.autoPayEnabled,
              billingDay: parseInt(formData.billingDay),
              updatedAt: new Date().toISOString()
            }
          : expense
      ))
      setEditingExpense(null)
    } else {
      const newExpense: FixedExpense = {
        id: Date.now().toString(),
        name: formData.name,
        amount: parseFloat(formData.amount),
        categoryId: formData.categoryId,
        bankId: formData.bankId || undefined,
        autoPayEnabled: formData.autoPayEnabled,
        billingDay: parseInt(formData.billingDay),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      onUpdateFixedExpenses([...fixedExpenses, newExpense])
    }

    setFormData({ 
      name: '', 
      amount: '', 
      categoryId: '', 
      bankId: '', 
      autoPayEnabled: false, 
      billingDay: '' 
    })
    setShowAddForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this fixed expense?')) {
      onUpdateFixedExpenses(fixedExpenses.filter(expense => expense.id !== id))
    }
  }

  const handleEdit = (expense: FixedExpense) => {
    setEditingExpense(expense)
    setFormData({
      name: expense.name,
      amount: expense.amount.toString(),
      categoryId: expense.categoryId,
      bankId: expense.bankId || '',
      autoPayEnabled: expense.autoPayEnabled,
      billingDay: expense.billingDay.toString()
    })
    setShowAddForm(true)
  }

  const getCategory = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId)
  }

  const getBank = (bankId?: string) => {
    if (!bankId) return null
    return banks.find(bank => bank.id === bankId)
  }

  const getTotalMonthlyFixedExpenses = () => {
    return fixedExpenses.reduce((total, expense) => total + expense.amount, 0)
  }

  const getUpcomingBills = () => {
    const today = new Date().getDate()
    return fixedExpenses
      .filter(expense => expense.billingDay >= today)
      .sort((a, b) => a.billingDay - b.billingDay)
      .slice(0, 5)
  }

  const getOverdueBills = () => {
    const today = new Date().getDate()
    return fixedExpenses.filter(expense => expense.billingDay < today)
  }

  const getRecommendedBank = (expense: FixedExpense) => {
    // Simple recommendation: choose checking account with highest balance
    const checkingBanks = banks.filter(bank => bank.type === 'checking')
    if (checkingBanks.length === 0) return null
    
    return checkingBanks.reduce((best, current) => 
      current.balance > best.balance ? current : best
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Fixed Expenses Management</CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              Monthly Total: {formatCurrency(getTotalMonthlyFixedExpenses())}
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Fixed Expense
          </Button>
        </CardHeader>
        <CardContent>
          {showAddForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-4">
                {editingExpense ? 'Edit Fixed Expense' : 'Add New Fixed Expense'}
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Expense Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Monthly Rent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.filter(cat => cat.type === 'expense').map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bank (Optional)</label>
                  <select
                    value={formData.bankId}
                    onChange={(e) => setFormData({...formData, bankId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select bank</option>
                    {banks.map((bank) => (
                      <option key={bank.id} value={bank.id}>
                        {bank.name} ({bank.type})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Billing Day (1-31)</label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={formData.billingDay}
                    onChange={(e) => setFormData({...formData, billingDay: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1"
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="autoPay"
                    checked={formData.autoPayEnabled}
                    onChange={(e) => setFormData({...formData, autoPayEnabled: e.target.checked})}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="autoPay" className="text-sm font-medium">
                    Enable Auto-Pay
                  </label>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button type="submit">
                  {editingExpense ? 'Update Expense' : 'Add Expense'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingExpense(null)
                    setFormData({ 
                      name: '', 
                      amount: '', 
                      categoryId: '', 
                      bankId: '', 
                      autoPayEnabled: false, 
                      billingDay: '' 
                    })
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {fixedExpenses.map((expense) => {
              const category = getCategory(expense.categoryId)
              const bank = getBank(expense.bankId)
              const recommendedBank = getRecommendedBank(expense)
              const today = new Date().getDate()
              const isOverdue = expense.billingDay < today
              const daysUntilDue = expense.billingDay >= today ? expense.billingDay - today : 31 - today + expense.billingDay
              
              return (
                <div key={expense.id} className={`border rounded-lg p-4 ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{category?.icon}</div>
                      <div>
                        <h4 className="font-semibold">{expense.name}</h4>
                        <p className="text-sm text-gray-500">{category?.name}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(expense)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(expense.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Amount</span>
                      <span className="font-semibold">{formatCurrency(expense.amount)}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Billing Day</span>
                      <span className="font-medium flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {expense.billingDay}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Auto-Pay</span>
                      <div className="flex items-center">
                        {expense.autoPayEnabled ? (
                          <ToggleRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ToggleLeft className="h-5 w-5 text-gray-400" />
                        )}
                        <span className="ml-1 text-sm">
                          {expense.autoPayEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                    </div>

                    {bank && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Bank</span>
                        <span className="text-sm font-medium">{bank.name}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Next Payment</span>
                      <span className={`text-sm font-medium ${isOverdue ? 'text-red-600' : 'text-yellow-600'}`}>
                        {isOverdue ? 'Overdue' : `${daysUntilDue} days`}
                      </span>
                    </div>

                    {!bank && recommendedBank && (
                      <div className="mt-3 p-2 bg-blue-50 rounded text-sm">
                        <p className="text-blue-700">
                          <strong>Recommendation:</strong> Use {recommendedBank.name} for this expense
                        </p>
                      </div>
                    )}

                    {isOverdue && (
                      <div className="mt-3 p-2 bg-red-100 rounded text-sm">
                        <p className="text-red-700">
                          <strong>Payment overdue!</strong> Pay as soon as possible.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
            
            {fixedExpenses.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                No fixed expenses added yet. Add your recurring bills to track them automatically!
              </div>
            )}
          </div>

          {(getUpcomingBills().length > 0 || getOverdueBills().length > 0) && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {getOverdueBills().length > 0 && (
                <div className="p-4 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Overdue Bills</h4>
                  <div className="space-y-2">
                    {getOverdueBills().map(expense => {
                      const category = getCategory(expense.categoryId)
                      return (
                        <div key={expense.id} className="flex justify-between items-center text-sm">
                          <span>{category?.icon} {expense.name}</span>
                          <span className="font-semibold text-red-700">{formatCurrency(expense.amount)}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {getUpcomingBills().length > 0 && (
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-3">Upcoming Bills</h4>
                  <div className="space-y-2">
                    {getUpcomingBills().map(expense => {
                      const category = getCategory(expense.categoryId)
                      const daysUntil = expense.billingDay - new Date().getDate()
                      return (
                        <div key={expense.id} className="flex justify-between items-center text-sm">
                          <span>{category?.icon} {expense.name} ({daysUntil} days)</span>
                          <span className="font-semibold text-yellow-700">{formatCurrency(expense.amount)}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
