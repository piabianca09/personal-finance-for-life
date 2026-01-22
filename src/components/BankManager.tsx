'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bank } from '@/types'
import { useCurrency } from '@/contexts/CurrencyContext'
import { banks as initialBanks } from '@/lib/data'
import { Edit2, Trash2, Plus, Building2, Wallet, PiggyBank, TrendingUp } from 'lucide-react'

interface BankManagerProps {
  banks: Bank[]
  onUpdateBanks: (banks: Bank[]) => void
}

const bankIcons = {
  checking: Building2,
  savings: PiggyBank,
  investment: TrendingUp,
}

const bankPurposes = [
  'Daily Expenses',
  'Emergency Fund',
  'Long-term Growth',
  'Travel Fund',
  'Home Purchase',
  'Education',
  'Retirement',
  'Investment',
  'Business',
  'Other'
]

const availableColors = ['#1e40af', '#166534', '#7c3aed', '#dc2626', '#ea580c', '#0891b2', '#be123c', '#4338ca', '#15803d', '#b91c1c']

export function BankManager({ banks, onUpdateBanks }: BankManagerProps) {
  const { formatCurrency } = useCurrency()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingBank, setEditingBank] = useState<Bank | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    type: 'checking' as 'checking' | 'savings' | 'investment',
    balance: '',
    purpose: '',
    color: '#1e40af'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.balance) {
      alert('Please fill in all required fields')
      return
    }

    if (editingBank) {
      onUpdateBanks(banks.map(bank => 
        bank.id === editingBank.id 
          ? {
              ...bank,
              name: formData.name,
              type: formData.type,
              balance: parseFloat(formData.balance),
              purpose: formData.purpose || undefined,
              color: formData.color,
              updatedAt: new Date().toISOString()
            }
          : bank
      ))
      setEditingBank(null)
    } else {
      const newBank: Bank = {
        id: Date.now().toString(),
        name: formData.name,
        type: formData.type,
        balance: parseFloat(formData.balance),
        purpose: formData.purpose || undefined,
        color: formData.color,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      onUpdateBanks([...banks, newBank])
    }

    setFormData({ name: '', type: 'checking', balance: '', purpose: '', color: '#1e40af' })
    setShowAddForm(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this bank? This may affect existing transactions and budgets.')) {
      onUpdateBanks(banks.filter(bank => bank.id !== id))
    }
  }

  const handleEdit = (bank: Bank) => {
    setEditingBank(bank)
    setFormData({
      name: bank.name,
      type: bank.type,
      balance: bank.balance.toString(),
      purpose: bank.purpose || '',
      color: bank.color
    })
    setShowAddForm(true)
  }

  const getTotalBalance = () => {
    return banks.reduce((total, bank) => total + bank.balance, 0)
  }

  const getBankIcon = (type: 'checking' | 'savings' | 'investment') => {
    const Icon = bankIcons[type]
    return <Icon className="h-5 w-5" />
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Bank Management</CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              Total Balance: {formatCurrency(getTotalBalance())}
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Bank
          </Button>
        </CardHeader>
        <CardContent>
          {showAddForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-4">
                {editingBank ? 'Edit Bank' : 'Add New Bank'}
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter bank name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Account Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as 'checking' | 'savings' | 'investment'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="checking">Checking</option>
                    <option value="savings">Savings</option>
                    <option value="investment">Investment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Current Balance</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.balance}
                    onChange={(e) => setFormData({...formData, balance: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Purpose</label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select purpose (optional)</option>
                    {bankPurposes.map((purpose) => (
                      <option key={purpose} value={purpose}>{purpose}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Color</label>
                  <div className="flex gap-2">
                    {availableColors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({...formData, color})}
                        className={`w-8 h-8 rounded border-2 transition-colors ${
                          formData.color === color ? 'border-gray-800' : 'border-gray-200'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button type="submit">
                  {editingBank ? 'Update Bank' : 'Add Bank'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingBank(null)
                    setFormData({ name: '', type: 'checking', balance: '', purpose: '', color: '#1e40af' })
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {banks.map((bank) => {
              const Icon = bankIcons[bank.type]
              return (
                <div key={bank.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                        style={{ backgroundColor: bank.color }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{bank.name}</h4>
                        <p className="text-sm text-gray-500 capitalize">{bank.type}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(bank)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(bank.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Balance</span>
                      <span className="font-semibold text-lg">{formatCurrency(bank.balance)}</span>
                    </div>
                    {bank.purpose && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Purpose</span>
                        <span className="text-sm font-medium">{bank.purpose}</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
            
            {banks.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                No banks added yet. Add your first bank to get started!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
