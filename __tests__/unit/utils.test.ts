import { cn, formatDate, formatDuration, debounce, highlightText, calculateLevel, KONAMI_CODE } from '@/lib/utils'

describe('cn utility', () => {
  it('merges class names correctly', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz')
  })

  it('merges Tailwind classes correctly', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })

  it('handles arrays', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar')
  })

  it('handles objects', () => {
    expect(cn({ foo: true, bar: false, baz: true })).toBe('foo baz')
  })
})

describe('formatDate', () => {
  it('formats date string correctly', () => {
    const result = formatDate('2024-01-15')
    expect(result).toMatch(/Jan/)
    expect(result).toMatch(/15/)
    expect(result).toMatch(/2024/)
  })

  it('formats Date object correctly', () => {
    const date = new Date('2024-06-20')
    const result = formatDate(date)
    expect(result).toMatch(/Jun/)
    expect(result).toMatch(/20/)
    expect(result).toMatch(/2024/)
  })
})

describe('formatDuration', () => {
  it('formats minutes under an hour', () => {
    expect(formatDuration(30)).toBe('30m')
    expect(formatDuration(45)).toBe('45m')
  })

  it('formats exactly one hour', () => {
    expect(formatDuration(60)).toBe('1h')
  })

  it('formats hours and minutes', () => {
    expect(formatDuration(90)).toBe('1h 30m')
    expect(formatDuration(150)).toBe('2h 30m')
  })

  it('formats multiple hours without minutes', () => {
    expect(formatDuration(120)).toBe('2h')
    expect(formatDuration(180)).toBe('3h')
  })
})

describe('debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('delays function execution', () => {
    const func = jest.fn()
    const debouncedFunc = debounce(func, 300)

    debouncedFunc()
    expect(func).not.toHaveBeenCalled()

    jest.advanceTimersByTime(300)
    expect(func).toHaveBeenCalledTimes(1)
  })

  it('cancels previous calls', () => {
    const func = jest.fn()
    const debouncedFunc = debounce(func, 300)

    debouncedFunc()
    debouncedFunc()
    debouncedFunc()

    jest.advanceTimersByTime(300)
    expect(func).toHaveBeenCalledTimes(1)
  })

  it('passes arguments correctly', () => {
    const func = jest.fn()
    const debouncedFunc = debounce(func, 300)

    debouncedFunc('arg1', 'arg2')
    jest.advanceTimersByTime(300)

    expect(func).toHaveBeenCalledWith('arg1', 'arg2')
  })
})

describe('highlightText', () => {
  it('wraps matching text in mark tags', () => {
    const result = highlightText('Hello World', 'World')
    expect(result).toContain('<mark')
    expect(result).toContain('World')
    expect(result).toContain('</mark>')
  })

  it('is case insensitive', () => {
    const result = highlightText('Hello World', 'world')
    expect(result).toContain('<mark')
  })

  it('returns original text when no query', () => {
    expect(highlightText('Hello World', '')).toBe('Hello World')
  })

  it('highlights multiple occurrences', () => {
    const result = highlightText('foo bar foo', 'foo')
    const matches = result.match(/<mark/g)
    expect(matches?.length).toBe(2)
  })
})

describe('calculateLevel', () => {
  it('returns level 1 for 0 points', () => {
    const result = calculateLevel(0)
    expect(result.level).toBe(1)
    expect(result.progress).toBe(0)
  })

  it('calculates progress correctly', () => {
    const result = calculateLevel(50)
    expect(result.level).toBe(1)
    expect(result.progress).toBe(50)
  })

  it('levels up at correct thresholds', () => {
    const result = calculateLevel(100)
    expect(result.level).toBe(2)
  })

  it('calculates next level points', () => {
    const result = calculateLevel(50)
    expect(result.nextLevelPoints).toBe(50)
  })
})

describe('KONAMI_CODE', () => {
  it('has correct sequence', () => {
    expect(KONAMI_CODE).toEqual([
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ])
  })

  it('has correct length', () => {
    expect(KONAMI_CODE.length).toBe(10)
  })
})
