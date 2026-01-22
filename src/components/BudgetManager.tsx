'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Budget, Category } from '@/types'
import { useCurrency } from '@/contexts/CurrencyContext'
import { categories, budgets as initialBudgets } from '@/lib/data'
import { Edit2, Trash2, Plus, AlertTriangle } from 'lucide-react'

interface BudgetManagerProps {
  budgets: Budget[]
  onUpdateBudgets: (budgets: Budget[]) => void
}

export function BudgetManager({ budgets, onUpdateBudgets }: BudgetManagerProps) {
  const { formatCurrency } = useCurrency()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null)
  const [formData, setFormData] = useState({
    categoryId: '',
    amount: '',
    period: 'monthly' as 'monthly' | 'yearly'
  })

  const expenseCategories = categories.filter(cat => cat.type === 'expense')

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.categoryId || !formData.amount) {
      alert('Please fill in all fields')
      return
    }

    const now = new Date()
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1)
    const endDate = formData.period === 'monthly' 
      ? new Date(now.getFullYear(), now.getMonth() + 1, 0)
      : new Date(now.getFullYear() + 1, 0, 0)

    if (editingBudget) {
      onUpdateBudgets(budgets.map(b => 
        b.id === editingBudget.id 
          ? {
              ...b,
              categoryId: formData.categoryId,
              amount: parseFloat(formData.amount),
              period: formData.period,
              startDate: startDate.toISOString().split('T')[0],
              endDate: endDate.toISOString().split('T')[0],
              updatedAt: new Date().toISOString()
            }
          : b
      ))
      setEditingBudget(null)
    } else {
      const newBudget: Budget = {
        id: Date.now().toString(),
        categoryId: formData.categoryId,
        amount: parseFloat(formData.amount),
        spent: 0,
        period: formData.period,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      onUpdateBudgets([...budgets, newBudget])
    }

    setFormData({ categoryId: '', amount: '', period: 'monthly' })
    setShowAddForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this budget?')) {
      onUpdateBudgets(budgets.filter(b => b.id !== id))
    }
  }

  const handleEdit = (budget: Budget) => {
    setEditingBudget(budget)
    setFormData({
      categoryId: budget.categoryId,
      amount: budget.amount.toString(),
      period: budget.period
    })
    setShowAddForm(true)
  }

  const budgetsWithCategories = budgets.map(budget => ({
    ...budget,
    category: categories.find(cat => cat.id === budget.categoryId)!
  }))

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Budget Management</CardTitle>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Budget
          </Button>
        </CardHeader>
        <CardContent>
          {showAddForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-4">
                {editingBudget ? 'Edit Budget' : 'Create New Budget'}
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select category</option>
                    {expenseCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Budget Amount</label>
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
                  <label className="block text-sm font-medium mb-1">Period</label>
                  <select
                    value={formData.period}
                    onChange={(e) => setFormData({...formData, period: e.target.value as 'monthly' | 'yearly'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button type="submit">
                  {editingBudget ? 'Update Budget' : 'Create Budget'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingBudget(null)
                    setFormData({ categoryId: '', amount: '', period: 'monthly' })
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {budgetsWithCategories.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No budgets set yet. Create your first budget!</p>
            ) : (
              budgetsWithCategories.map((budget) => {
                const percentage = budget.amount > 0 ? (budget.spent / budget.amount) * 100 : 0
                const remaining = budget.amount - budget.spent
                const isOverBudget = remaining < 0

                return (
                  <div key={budget.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{budget.category.icon}</span>
                        <div>
                          <h4 className="font-semibold">{budget.category.name}</h4>
                          <p className="text-sm text-gray-500 capitalize">{budget.period} budget</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {isOverBudget && (
                          <div className="flex items-center text-red-600">
                            <AlertTriangle className="h-4 w-4 mr-1" />
                            <span className="text-sm">Over budget</span>
                          </div>
                        )}
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(budget)}>
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(budget.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Spent: {formatCurrency(budget.spent)}</span>
                        <span>Budget: {formatCurrency(budget.amount)}</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className={remaining >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {remaining >= 0 ? `${formatCurrency(remaining)} remaining` : `${formatCurrency(Math.abs(remaining))} over`}
                        </span>
                        <span className="text-gray-500">{percentage.toFixed(0)}% used</span>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
