'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { SearchResult, SearchFilters } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'

interface SearchContextType {
  query: string
  setQuery: (query: string) => void
  results: SearchResult[]
  setResults: (results: SearchResult[]) => void
  filters: SearchFilters
  setFilters: (filters: SearchFilters) => void
  isSearching: boolean
  setIsSearching: (isSearching: boolean) => void
  searchHistory: string[]
  addToHistory: (query: string) => void
  clearHistory: () => void
  suggestedQueries: string[]
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

const DEFAULT_SUGGESTIONS = [
  'JavaScript basics',
  'React hooks',
  'TypeScript tutorial',
  'CSS animations',
  'Node.js API',
  'Database design',
  'Git commands',
  'Testing strategies'
]

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [filters, setFilters] = useState<SearchFilters>({})
  const [isSearching, setIsSearching] = useState(false)
  const [searchHistory, setSearchHistory] = useLocalStorage<string[]>('search-history', [])

  const addToHistory = useCallback((newQuery: string) => {
    if (!newQuery.trim()) return
    const updated = [newQuery, ...searchHistory.filter(q => q !== newQuery)].slice(0, 10)
    setSearchHistory(updated)
  }, [searchHistory, setSearchHistory])

  const clearHistory = useCallback(() => {
    setSearchHistory([])
  }, [setSearchHistory])

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        results,
        setResults,
        filters,
        setFilters,
        isSearching,
        setIsSearching,
        searchHistory,
        addToHistory,
        clearHistory,
        suggestedQueries: DEFAULT_SUGGESTIONS
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider')
  }
  return context
}
