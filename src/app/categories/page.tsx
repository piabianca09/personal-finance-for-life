'use client'

import { useState } from 'react'
import { CategoryManager } from '@/components/CategoryManager'
import { Navigation } from '@/components/Navigation'
import { categories as initialCategories } from '@/lib/data'
import { Category } from '@/types'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="categories" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategoryManager 
          categories={categories} 
          onUpdateCategories={setCategories}
        />
      </main>
    </div>
  )
}
