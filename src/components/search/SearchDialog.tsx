'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Search, X, Clock, TrendingUp, BookOpen, Award, User, Loader2 } from 'lucide-react'
import { useSearch } from '@/contexts/SearchContext'
import { SearchResult } from '@/types'
import { debounce } from '@/lib/utils'
import Link from 'next/link'

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const typeIcons = {
  course: BookOpen,
  module: BookOpen,
  badge: Award,
  user: User,
}

const typeColors = {
  course: 'bg-blue-500',
  module: 'bg-green-500',
  badge: 'bg-yellow-500',
  user: 'bg-purple-500',
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const {
    query,
    setQuery,
    results,
    setResults,
    isSearching,
    setIsSearching,
    searchHistory,
    addToHistory,
    clearHistory,
    suggestedQueries,
  } = useSearch()

  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setIsSearching(true)
    try {
      const params = new URLSearchParams({ q: searchQuery })
      if (activeFilters.length > 0) {
        params.append('types', activeFilters.join(','))
      }

      const response = await fetch(`/api/search?${params}`)
      const data = await response.json()
      setResults(data.results || [])
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }, [activeFilters, setResults, setIsSearching])

  const debouncedSearch = useCallback(
    debounce((q: string) => performSearch(q), 300),
    [performSearch]
  )

  useEffect(() => {
    debouncedSearch(query)
  }, [query, debouncedSearch])

  const handleSelect = (result: SearchResult) => {
    addToHistory(query)
    onOpenChange(false)
  }

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 gap-0">
        <div className="flex items-center border-b px-4">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search courses, modules, badges..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 text-lg"
            autoFocus
          />
          {query && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuery('')}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="p-4 border-b">
          <div className="flex gap-2 flex-wrap">
            {['course', 'module', 'badge', 'user'].map((type) => (
              <Badge
                key={type}
                variant={activeFilters.includes(type) ? 'default' : 'outline'}
                className="cursor-pointer capitalize"
                onClick={() => toggleFilter(type)}
              >
                {type}s
              </Badge>
            ))}
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          {isSearching ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span className="ml-2">Searching...</span>
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              {results.map((result) => {
                const Icon = typeIcons[result.type]
                return (
                  <Link
                    key={result.id}
                    href={result.url}
                    onClick={() => handleSelect(result)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className={`p-2 rounded ${typeColors[result.type]}`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{result.title}</div>
                      <div className="text-sm text-muted-foreground truncate">
                        {result.description}
                      </div>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {result.type}
                    </Badge>
                  </Link>
                )
              })}
            </div>
          ) : query ? (
            <div className="p-8 text-center text-muted-foreground">
              No results found for &quot;{query}&quot;
            </div>
          ) : (
            <div className="p-4">
              {searchHistory.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Clock className="h-4 w-4" />
                      Recent Searches
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearHistory}
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((item, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => setQuery(item)}
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-sm font-medium mb-2">
                  <TrendingUp className="h-4 w-4" />
                  Suggested Searches
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestedQueries.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer"
                      onClick={() => setQuery(suggestion)}
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-3 border-t bg-muted/50 text-xs text-muted-foreground flex justify-between">
          <div>
            <kbd className="px-1.5 py-0.5 rounded bg-background border">↑</kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-background border ml-1">↓</kbd>
            <span className="ml-2">Navigate</span>
          </div>
          <div>
            <kbd className="px-1.5 py-0.5 rounded bg-background border">Enter</kbd>
            <span className="ml-2">Select</span>
          </div>
          <div>
            <kbd className="px-1.5 py-0.5 rounded bg-background border">Esc</kbd>
            <span className="ml-2">Close</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
