'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Bank } from '@/types'
import { useCurrency } from '@/contexts/CurrencyContext'
import { creditCards as initialCreditCards, banks } from '@/lib/data'
import { Edit2, Trash2, Plus, CreditCard as CreditCardIcon, AlertTriangle } from 'lucide-react'

interface CreditCardManagerProps {
  creditCards: CreditCard[]
  onUpdateCreditCards: (creditCards: CreditCard[]) => void
}

export function CreditCardManager({ creditCards, onUpdateCreditCards }: CreditCardManagerProps) {
  const { formatCurrency } = useCurrency()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingCard, setEditingCard] = useState<CreditCard | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    bankId: '',
    limit: '',
    currentBalance: '',
    dueDate: '',
    apr: '',
    minimumPayment: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.bankId || !formData.limit || !formData.dueDate || !formData.apr) {
      alert('Please fill in all required fields')
      return
    }

    if (editingCard) {
      onUpdateCreditCards(creditCards.map(card => 
        card.id === editingCard.id 
          ? {
              ...card,
              name: formData.name,
              bankId: formData.bankId,
              limit: parseFloat(formData.limit),
              currentBalance: parseFloat(formData.currentBalance) || 0,
              dueDate: parseInt(formData.dueDate),
              apr: parseFloat(formData.apr),
              minimumPayment: parseFloat(formData.minimumPayment) || 0,
              updatedAt: new Date().toISOString()
            }
          : card
      ))
      setEditingCard(null)
    } else {
      const newCard: CreditCard = {
        id: Date.now().toString(),
        name: formData.name,
        bankId: formData.bankId,
        limit: parseFloat(formData.limit),
        currentBalance: parseFloat(formData.currentBalance) || 0,
        dueDate: parseInt(formData.dueDate),
        apr: parseFloat(formData.apr),
        minimumPayment: parseFloat(formData.minimumPayment) || 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      onUpdateCreditCards([...creditCards, newCard])
    }

    setFormData({ 
      name: '', 
      bankId: '', 
      limit: '', 
      currentBalance: '', 
      dueDate: '', 
      apr: '', 
      minimumPayment: '' 
    })
    setShowAddForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this credit card?')) {
      onUpdateCreditCards(creditCards.filter(card => card.id !== id))
    }
  }

  const handleEdit = (card: CreditCard) => {
    setEditingCard(card)
    setFormData({
      name: card.name,
      bankId: card.bankId,
      limit: card.limit.toString(),
      currentBalance: card.currentBalance.toString(),
      dueDate: card.dueDate.toString(),
      apr: card.apr.toString(),
      minimumPayment: card.minimumPayment.toString()
    })
    setShowAddForm(true)
  }

  const getUtilizationRate = (balance: number, limit: number) => {
    return limit > 0 ? (balance / limit) * 100 : 0
  }

  const getUtilizationColor = (rate: number) => {
    if (rate >= 90) return 'text-red-600 bg-red-50'
    if (rate >= 70) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  const getTotalCreditLimit = () => {
    return creditCards.reduce((total, card) => total + card.limit, 0)
  }

  const getTotalBalance = () => {
    return creditCards.reduce((total, card) => total + card.currentBalance, 0)
  }

  const getAverageUtilization = () => {
    if (creditCards.length === 0) return 0
    const totalUtilization = creditCards.reduce((total, card) => 
      total + getUtilizationRate(card.currentBalance, card.limit), 0
    )
    return totalUtilization / creditCards.length
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Credit Card Management</CardTitle>
            <div className="text-sm text-gray-500 mt-1 space-y-1">
              <p>Total Limit: {formatCurrency(getTotalCreditLimit())}</p>
              <p>Total Balance: {formatCurrency(getTotalBalance())}</p>
              <p>Avg Utilization: {getAverageUtilization().toFixed(1)}%</p>
            </div>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Credit Card
          </Button>
        </CardHeader>
        <CardContent>
          {showAddForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-4">
                {editingCard ? 'Edit Credit Card' : 'Add New Credit Card'}
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Card Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Chase Sapphire"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bank</label>
                  <select
                    value={formData.bankId}
                    onChange={(e) => setFormData({...formData, bankId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select bank</option>
                    {banks.map((bank) => (
                      <option key={bank.id} value={bank.id}>{bank.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Credit Limit</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.limit}
                    onChange={(e) => setFormData({...formData, limit: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Current Balance</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.currentBalance}
                    onChange={(e) => setFormData({...formData, currentBalance: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date (day of month)</label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="15"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">APR (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.apr}
                    onChange={(e) => setFormData({...formData, apr: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="18.99"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Minimum Payment</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.minimumPayment}
                    onChange={(e) => setFormData({...formData, minimumPayment: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button type="submit">
                  {editingCard ? 'Update Card' : 'Add Card'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCard(null)
                    setFormData({ 
                      name: '', 
                      bankId: '', 
                      limit: '', 
                      currentBalance: '', 
                      dueDate: '', 
                      apr: '', 
                      minimumPayment: '' 
                    })
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {creditCards.map((card) => {
              const bank = banks.find(b => b.id === card.bankId)
              const utilizationRate = getUtilizationRate(card.currentBalance, card.limit)
              const utilizationColor = getUtilizationColor(utilizationRate)
              
              return (
                <div key={card.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                        <CreditCardIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{card.name}</h4>
                        <p className="text-sm text-gray-500">{bank?.name}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(card)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(card.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Balance</span>
                      <span className="font-semibold">{formatCurrency(card.currentBalance)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Credit Limit</span>
                      <span className="font-medium">{formatCurrency(card.limit)}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Utilization</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${utilizationColor}`}>
                        {utilizationRate.toFixed(1)}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          utilizationRate >= 90 ? 'bg-red-500' : 
                          utilizationRate >= 70 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(utilizationRate, 100)}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-600">Due: </span>
                        <span className="font-medium">Day {card.dueDate}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">APR: </span>
                        <span className="font-medium">{card.apr}%</span>
                      </div>
                    </div>

                    {card.minimumPayment > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Min Payment</span>
                        <span className="font-medium">{formatCurrency(card.minimumPayment)}</span>
                      </div>
                    )}

                    {utilizationRate >= 70 && (
                      <div className="flex items-center text-yellow-600 text-sm">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        <span>High utilization - consider paying down balance</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
            
            {creditCards.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                No credit cards added yet. Add your first credit card to track utilization!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
