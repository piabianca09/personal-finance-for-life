'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AIRecommendation, Bank, SavingsGoal, Transaction } from '@/types'
import { formatDate } from '@/lib/utils'
import { useCurrency } from '@/contexts/CurrencyContext'
import { banks, transactions, savingsGoals } from '@/lib/data'
import { Brain, TrendingUp, Target, AlertCircle, Lightbulb, Calculator } from 'lucide-react'

interface AIFinancialAssistantProps {
  banks: Bank[]
  transactions: Transaction[]
  savingsGoals: SavingsGoal[]
}

export function AIFinancialAssistant({ banks, transactions, savingsGoals }: AIFinancialAssistantProps) {
  const { formatCurrency } = useCurrency()
  const [activeTab, setActiveTab] = useState<'savings' | 'expenses' | 'goals'>('savings')
  const [goalAmount, setGoalAmount] = useState('')
  const [goalDate, setGoalDate] = useState('')
  const [goalName, setGoalName] = useState('')
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])

  const calculateMonthlyIncome = () => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    
    return transactions
      .filter(t => t.type === 'income')
      .filter(t => {
        const date = new Date(t.date)
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear
      })
      .reduce((total, t) => total + t.amount, 0)
  }

  const calculateMonthlyExpenses = () => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    
    return transactions
      .filter(t => t.type === 'expense')
      .filter(t => {
        const date = new Date(t.date)
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear
      })
      .reduce((total, t) => total + t.amount, 0)
  }

  const generateSavingsPlan = () => {
    if (!goalAmount || !goalDate || !goalName) {
      alert('Please fill in all fields')
      return
    }

    const targetAmount = parseFloat(goalAmount)
    const targetDate = new Date(goalDate)
    const today = new Date()
    const monthsRemaining = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30))
    
    if (monthsRemaining <= 0) {
      alert('Target date must be in the future')
      return
    }

    const monthlyIncome = calculateMonthlyIncome()
    const monthlyExpenses = calculateMonthlyExpenses()
    const availableForSavings = monthlyIncome - monthlyExpenses
    const requiredMonthlySavings = targetAmount / monthsRemaining

    const newRecommendations: AIRecommendation[] = []

    // Find best banks for savings
    const savingsBanks = banks.filter(bank => bank.type === 'savings').sort((a, b) => b.balance - a.balance)
    const checkingBanks = banks.filter(bank => bank.type === 'checking').sort((a, b) => b.balance - a.balance)

    if (requiredMonthlySavings > availableForSavings) {
      newRecommendations.push({
        type: 'expense',
        title: 'Reduce Monthly Expenses',
        description: `You need to save ${formatCurrency(requiredMonthlySavings)} per month, but only have ${formatCurrency(availableForSavings)} available.`,
        action: `Reduce expenses by ${formatCurrency(requiredMonthlySavings - availableForSavings)} per month or extend your timeline.`,
        priority: 'high',
        potentialSavings: requiredMonthlySavings - availableForSavings
      })
    }

    // Bank recommendations
    if (savingsBanks.length > 0) {
      const bestSavingsBank = savingsBanks[0]
      newRecommendations.push({
        type: 'bank',
        title: `Use ${bestSavingsBank.name} for ${goalName}`,
        description: `This account currently has ${formatCurrency(bestSavingsBank.balance)} and is designated for ${bestSavingsBank.purpose || 'savings'}.`,
        action: `Transfer ${formatCurrency(requiredMonthlySavings)} monthly to ${bestSavingsBank.name}`,
        priority: 'medium'
      })
    }

    if (checkingBanks.length > 0) {
      const primaryChecking = checkingBanks[0]
      newRecommendations.push({
        type: 'bank',
        title: `Set up Auto-transfer from ${primaryChecking.name}`,
        description: `Automate your savings by setting up a monthly transfer.`,
        action: `Auto-transfer ${formatCurrency(requiredMonthlySavings)} on the 1st of each month`,
        priority: 'medium'
      })
    }

    // Expense optimization recommendations
    const expenseCategories = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        if (!acc[t.categoryId]) {
          acc[t.categoryId] = { amount: 0, count: 0 }
        }
        acc[t.categoryId].amount += t.amount
        acc[t.categoryId].count += 1
        return acc
      }, {} as Record<string, { amount: number; count: number }>)

    const topExpenseCategory = Object.entries(expenseCategories)
      .sort(([,a], [,b]) => b.amount - a.amount)[0]

    if (topExpenseCategory && topExpenseCategory[1].amount > 500) {
      newRecommendations.push({
        type: 'expense',
        title: 'Review High Spending Category',
        description: `Your highest expense category has ${formatCurrency(topExpenseCategory[1].amount)} in monthly spending.`,
        action: 'Look for ways to reduce this category by 10-20%',
        priority: 'medium',
        potentialSavings: topExpenseCategory[1].amount * 0.15
      })
    }

    setRecommendations(newRecommendations)
  }

  const generateExpenseOptimization = () => {
    const monthlyIncome = calculateMonthlyIncome()
    const monthlyExpenses = calculateMonthlyExpenses()
    const savingsRate = ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100

    const newRecommendations: AIRecommendation[] = []

    if (savingsRate < 20) {
      newRecommendations.push({
        type: 'expense',
        title: 'Low Savings Rate',
        description: `Your current savings rate is ${savingsRate.toFixed(1)}%. Financial experts recommend 20%.`,
        action: 'Aim to reduce expenses or increase income to improve your savings rate.',
        priority: 'high',
        potentialSavings: monthlyIncome * 0.2 - (monthlyIncome - monthlyExpenses)
      })
    }

    // Find recurring expenses
    const recurringExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        const key = `${t.description}-${t.categoryId}`
        if (!acc[key]) {
          acc[key] = { count: 0, total: 0, description: t.description }
        }
        acc[key].count += 1
        acc[key].total += t.amount
        return acc
      }, {} as Record<string, { count: number; total: number; description: string }>)

    Object.values(recurringExpenses)
      .filter(expense => expense.count >= 2)
      .sort((a, b) => b.total - a.total)
      .slice(0, 3)
      .forEach(expense => {
        newRecommendations.push({
          type: 'expense',
          title: `Review ${expense.description}`,
          description: `This appears to be a recurring expense totaling ${formatCurrency(expense.total)} over ${expense.count} transactions.`,
          action: 'Consider if this expense can be reduced or eliminated.',
          priority: 'medium',
          potentialSavings: expense.total * 0.1
        })
      })

    setRecommendations(newRecommendations)
  }

  const generateGoalOptimization = () => {
    const newRecommendations: AIRecommendation[] = []

    savingsGoals.forEach(goal => {
      const monthsRemaining = Math.ceil((new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30))
      const progress = (goal.currentAmount / goal.targetAmount) * 100

      if (progress < 50 && monthsRemaining < 6) {
        newRecommendations.push({
          type: 'savings',
          title: `Accelerate ${goal.name} Savings`,
          description: `You're only ${progress.toFixed(1)}% to your goal with ${monthsRemaining} months remaining.`,
          action: `Increase monthly contribution to ${formatCurrency((goal.targetAmount - goal.currentAmount) / monthsRemaining)}`,
          priority: 'high'
        })
      }

      if (goal.recommendedBankId) {
        const recommendedBank = banks.find(b => b.id === goal.recommendedBankId)
        if (recommendedBank) {
          newRecommendations.push({
            type: 'bank',
            title: `Optimize ${goal.name} Fund Location`,
            description: `Your goal is recommended for ${recommendedBank.name} which currently holds ${formatCurrency(recommendedBank.balance)}.`,
            action: `Consolidate savings in ${recommendedBank.name} for better tracking and potentially higher interest.`,
            priority: 'medium'
          })
        }
      }
    })

    setRecommendations(newRecommendations)
  }

  const getPriorityColor = (priority: 'low' | 'medium' | 'high') => {
    switch (priority) {
      case 'high': return 'bg-red-50 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-50 text-green-700 border-green-200'
    }
  }

  const getRecommendationIcon = (type: AIRecommendation['type']) => {
    switch (type) {
      case 'savings': return <Target className="h-5 w-5" />
      case 'expense': return <TrendingUp className="h-5 w-5" />
      case 'bank': return <Calculator className="h-5 w-5" />
      case 'credit_card': return <AlertCircle className="h-5 w-5" />
      default: return <Lightbulb className="h-5 w-5" />
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-6 w-6 mr-2 text-purple-600" />
            AI Financial Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4 mb-6">
            <Button
              variant={activeTab === 'savings' ? 'default' : 'outline'}
              onClick={() => setActiveTab('savings')}
            >
              <Target className="h-4 w-4 mr-2" />
              Savings Planner
            </Button>
            <Button
              variant={activeTab === 'expenses' ? 'default' : 'outline'}
              onClick={() => setActiveTab('expenses')}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Expense Optimizer
            </Button>
            <Button
              variant={activeTab === 'goals' ? 'default' : 'outline'}
              onClick={() => setActiveTab('goals')}
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              Goal Analysis
            </Button>
          </div>

          {activeTab === 'savings' && (
            <div className="space-y-6">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-semibold mb-4">Create a Savings Plan</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Goal Name</label>
                    <input
                      type="text"
                      value={goalName}
                      onChange={(e) => setGoalName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="e.g., Vacation to Japan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Target Amount</label>
                    <input
                      type="number"
                      value={goalAmount}
                      onChange={(e) => setGoalAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="25000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Target Date</label>
                    <input
                      type="date"
                      value={goalDate}
                      onChange={(e) => setGoalDate(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
                <Button onClick={generateSavingsPlan} className="mt-4">
                  <Calculator className="h-4 w-4 mr-2" />
                  Generate Savings Plan
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Current Financial Snapshot</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Monthly Income:</span>
                      <span className="font-medium">{formatCurrency(calculateMonthlyIncome())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Monthly Expenses:</span>
                      <span className="font-medium">{formatCurrency(calculateMonthlyExpenses())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Available for Savings:</span>
                      <span className="font-medium text-green-600">
                        {formatCurrency(calculateMonthlyIncome() - calculateMonthlyExpenses())}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Bank Overview</h4>
                  <div className="space-y-2 text-sm">
                    {banks.map(bank => (
                      <div key={bank.id} className="flex justify-between">
                        <span>{bank.name} ({bank.type}):</span>
                        <span className="font-medium">{formatCurrency(bank.balance)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'expenses' && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold mb-4">Expense Optimization</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Analyze your spending patterns and find opportunities to save money.
                </p>
                <Button onClick={generateExpenseOptimization}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Analyze Expenses
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-6">
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold mb-4">Goal Progress Analysis</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Review your current savings goals and get recommendations to stay on track.
                </p>
                <Button onClick={generateGoalOptimization}>
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Analyze Goals
                </Button>
              </div>
            </div>
          )}

          {recommendations.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-semibold">AI Recommendations</h3>
              {recommendations.map((rec, index) => (
                <div key={index} className={`p-4 border rounded-lg ${getPriorityColor(rec.priority)}`}>
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">
                      {getRecommendationIcon(rec.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{rec.title}</h4>
                      <p className="text-sm mt-1 opacity-90">{rec.description}</p>
                      <p className="text-sm mt-2 font-medium">{rec.action}</p>
                      {rec.potentialSavings && (
                        <p className="text-sm mt-1 font-semibold">
                          Potential savings: {formatCurrency(rec.potentialSavings)}/month
                        </p>
                      )}
                    </div>
                    <div className="text-xs font-medium uppercase">
                      {rec.priority} priority
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
