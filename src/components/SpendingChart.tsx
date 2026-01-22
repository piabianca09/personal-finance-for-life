'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Transaction, Category } from '@/types'
import { categories, transactions } from '@/lib/data'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface SpendingChartProps {
  transactions?: Transaction[]
}

export function SpendingChart({ transactions: transactionData = transactions }: SpendingChartProps) {
  const expensesByCategory = transactionData
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      const category = categories.find(c => c.id === transaction.categoryId)
      if (category) {
        if (!acc[category.id]) {
          acc[category.id] = {
            name: category.name,
            value: 0,
            color: category.color,
            icon: category.icon
          }
        }
        acc[category.id].value += transaction.amount
      }
      return acc
    }, {} as Record<string, { name: string; value: number; color: string; icon: string }>)

  const chartData = Object.values(expensesByCategory)

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-gray-300 rounded shadow">
          <p className="font-semibold">{payload[0].payload.icon} {payload[0].name}</p>
          <p className="text-sm">${payload[0].value.toFixed(2)}</p>
        </div>
      )
    }
    return null
  }

  const renderCustomLabel = (entry: any) => {
    return `${entry.icon} ${entry.name}`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
