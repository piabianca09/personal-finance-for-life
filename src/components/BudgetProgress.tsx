'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Budget, Category } from '@/types'
import { useCurrency } from '@/contexts/CurrencyContext'
import { categories } from '@/lib/data'

interface BudgetProgressProps {
  budgets: (Budget & { category: Category })[]
}

export function BudgetProgress({ budgets }: BudgetProgressProps) {
  const { formatCurrency } = useCurrency()
  
  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {budgets.map((budget) => {
            const percentage = (budget.spent / budget.amount) * 100
            const remaining = budget.amount - budget.spent
            
            return (
              <div key={budget.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{budget.category.icon}</span>
                    <span className="font-medium">{budget.category.name}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {formatCurrency(budget.spent)} / {formatCurrency(budget.amount)}
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className={remaining >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {remaining >= 0 ? `${formatCurrency(remaining)} left` : `${formatCurrency(Math.abs(remaining))} over`}
                  </span>
                  <span className="text-gray-500">{percentage.toFixed(0)}% used</span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
