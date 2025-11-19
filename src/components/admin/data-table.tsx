'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  Filter
} from 'lucide-react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  searchable?: boolean;
  searchKeys?: (keyof T)[];
  onRowClick?: (row: T) => void;
  onExport?: () => void;
  className?: string;
  emptyMessage?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  pageSize = 10,
  searchable = true,
  searchKeys,
  onRowClick,
  onExport,
  className,
  emptyMessage = 'No data available'
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;

    const keys = searchKeys || columns.map(c => c.key as keyof T);
    return data.filter(row =>
      keys.some(key => {
        const value = row[key];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(searchQuery.toLowerCase());
      })
    );
  }, [data, searchQuery, searchKeys, columns]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue === bValue) return 0;
      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      const comparison = aValue < bValue ? -1 : 1;
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [filteredData, sortKey, sortOrder]);

  // Paginate data
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const getValue = (row: T, key: keyof T | string): unknown => {
    if (typeof key === 'string' && key.includes('.')) {
      return key.split('.').reduce((obj, k) => (obj as Record<string, unknown>)?.[k], row);
    }
    return row[key as keyof T];
  };

  return (
    <div className={cn('rounded-lg border-2 border-[hsl(var(--retro-teal))] bg-white', className)}>
      {/* Header */}
      <div className="p-4 border-b-2 border-[hsl(var(--retro-teal))]">
        <div className="flex items-center justify-between gap-4">
          {searchable && (
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--retro-brown))] opacity-50" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-4 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal-light))] focus:border-[hsl(var(--retro-teal))] outline-none text-sm"
              />
            </div>
          )}
          <div className="flex items-center gap-2">
            {onExport && (
              <button
                onClick={onExport}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[hsl(var(--retro-orange-light))] hover:bg-[hsl(var(--retro-orange))] text-[hsl(var(--retro-brown))] text-sm font-medium transition-colors"
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[hsl(var(--retro-cream))]">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={cn(
                    'px-4 py-3 text-left text-sm font-semibold text-[hsl(var(--retro-brown))]',
                    column.sortable && 'cursor-pointer hover:bg-[hsl(var(--retro-teal-light))]',
                    column.className
                  )}
                  onClick={() => column.sortable && handleSort(String(column.key))}
                >
                  <div className="flex items-center gap-2">
                    {column.header}
                    {column.sortable && sortKey === column.key && (
                      sortOrder === 'asc' ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-sm text-[hsl(var(--retro-brown))] opacity-60"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr
                  key={index}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'border-t border-[hsl(var(--retro-cream))]',
                    onRowClick && 'cursor-pointer hover:bg-[hsl(var(--retro-cream))]',
                    index % 2 === 0 ? 'bg-white' : 'bg-[hsl(var(--retro-cream))]/50'
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      className={cn(
                        'px-4 py-3 text-sm text-[hsl(var(--retro-brown))]',
                        column.className
                      )}
                    >
                      {column.render
                        ? column.render(getValue(row, column.key), row)
                        : String(getValue(row, column.key) ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t-2 border-[hsl(var(--retro-teal))] flex items-center justify-between">
          <p className="text-sm text-[hsl(var(--retro-brown))] opacity-70">
            Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4 text-[hsl(var(--retro-brown))]" />
            </button>
            <span className="px-3 py-1 rounded-lg bg-[hsl(var(--retro-teal-light))] text-sm font-medium text-[hsl(var(--retro-brown))]">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4 text-[hsl(var(--retro-brown))]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Badge component for status indicators
interface StatusBadgeProps {
  status: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
}

export function StatusBadge({ status, variant = 'default' }: StatusBadgeProps) {
  const variants = {
    success: 'bg-[hsl(var(--retro-green-light))] text-[hsl(var(--retro-green))]',
    warning: 'bg-[hsl(var(--retro-yellow-light))] text-[hsl(var(--retro-brown))]',
    error: 'bg-[hsl(var(--retro-pink-light))] text-[hsl(var(--retro-pink))]',
    info: 'bg-[hsl(var(--retro-teal-light))] text-[hsl(var(--retro-teal))]',
    default: 'bg-[hsl(var(--retro-cream))] text-[hsl(var(--retro-brown))]'
  };

  return (
    <span className={cn('px-2 py-1 rounded-full text-xs font-medium', variants[variant])}>
      {status}
    </span>
  );
}
