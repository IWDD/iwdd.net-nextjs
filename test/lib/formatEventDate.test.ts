import { describe, expect, it } from 'vitest'

import { formatEventDate } from '@/lib/formatEventDate'

describe('formatEventDate', () => {
  it('日本時間で整形する', () => {
    expect(
      formatEventDate('2024-06-08T05:00:00.000Z', 'YYYY.MM.DD HH:mm'),
    ).toBe('2024.06.08 14:00')
  })

  it('UTC で前日の日時も日本時間の日付で整形する', () => {
    expect(
      formatEventDate('2024-06-08T16:00:00.000Z', 'YYYY.MM.DD HH:mm'),
    ).toBe('2024.06.09 01:00')
  })
})
