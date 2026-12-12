import { describe, expect, it } from 'vitest'

import { formatPrice } from '@/lib/formatPrice'

describe('formatPrice', () => {
  it('0 円は「無料」と表示する', () => {
    expect(formatPrice(0)).toBe('無料')
  })

  it('金額に「円」を付ける', () => {
    expect(formatPrice(500)).toBe('500円')
  })

  it('3 桁ごとにカンマで区切る', () => {
    expect(formatPrice(1000)).toBe('1,000円')
  })
})
