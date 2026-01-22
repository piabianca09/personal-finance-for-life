'use client'

import { useState } from 'react'
import { useCurrency } from '@/contexts/CurrencyContext'
import { Button } from '@/components/ui/button'
import { DollarSign, Menu, X, Home, CreditCard, Building2, Target, Settings, Brain, FileText, PiggyBank, TrendingUp } from 'lucide-react'

interface NavigationProps {
  currentPage: string
}

export function Navigation({ currentPage }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { currency, setCurrency } = useCurrency()

  const navigationGroups = [
    {
      title: 'Main',
      items: [
        { href: '/', label: 'Dashboard', icon: Home, current: currentPage === 'dashboard' },
      ]
    },
    {
      title: 'Money Management',
      items: [
        { href: '/transactions', label: 'Transactions', icon: FileText, current: currentPage === 'transactions' },
        { href: '/banks', label: 'Banks', icon: Building2, current: currentPage === 'banks' },
        { href: '/credit-cards', label: 'Credit Cards', icon: CreditCard, current: currentPage === 'credit-cards' },
      ]
    },
    {
      title: 'Planning & Analysis',
      items: [
        { href: '/budgets', label: 'Budgets', icon: PiggyBank, current: currentPage === 'budgets' },
        { href: '/fixed-expenses', label: 'Fixed Expenses', icon: TrendingUp, current: currentPage === 'fixed-expenses' },
        { href: '/ai-assistant', label: 'AI Assistant', icon: Brain, current: currentPage === 'ai-assistant' },
      ]
    },
    {
      title: 'Settings',
      items: [
        { href: '/categories', label: 'Categories', icon: Settings, current: currentPage === 'categories' },
      ]
    }
  ]

  const toggleCurrency = () => {
    setCurrency(currency === 'USD' ? 'PHP' : 'USD')
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Personal Finance</h1>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6">
              {navigationGroups.map((group) => (
                <div key={group.title} className="relative group">
                  <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-gray-900 py-2">
                    <span>{group.title}</span>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-1">
                      {group.items.map((item) => {
                        const Icon = item.icon
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            className={`flex items-center space-x-2 px-4 py-2 text-sm ${
                              item.current
                                ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Currency Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleCurrency}
              className="flex items-center space-x-2"
            >
              <DollarSign className="h-4 w-4" />
              <span className="font-medium">{currency}</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <div className="py-2 space-y-2">
              {navigationGroups.map((group) => (
                <div key={group.title}>
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {group.title}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-md ${
                          item.current
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </a>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
