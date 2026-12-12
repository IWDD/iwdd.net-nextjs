import { describe, expect, it } from 'vitest'

import { events } from '@/lib/events'
import type { DataEvent } from '@/types/DataEvents'

// 型チェックは必須のキーの欠落や型の誤りを検出するが、JSON の余分なキーは検出しない。
// 任意のキー（cancelled など）の書き間違いや日時の書式はここで検査する。
const KNOWN_KEYS: readonly string[] = [
  'vol',
  'event_url',
  'start_at',
  'end_at',
  'place',
  'price',
  'hash_tags',
  'topics',
  'cancelled',
] satisfies readonly (keyof DataEvent)[]

// タイムゾーンの無い日時は実行環境のタイムゾーンで解釈されてしまうので、Z か時差の付いた形式に限る
const ISO_DATE_TIME_WITH_OFFSET =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?(Z|[+-]\d{2}:\d{2})$/

describe('data.json のイベント', () => {
  it('既知のキーだけを持つ', () => {
    const unknownKeys = events.flatMap((event) =>
      Object.keys(event)
        .filter((key) => !KNOWN_KEYS.includes(key))
        .map((key) => `vol.${event.vol}: ${key}`),
    )

    expect(unknownKeys).toEqual([])
  })

  it('開始・終了日時はタイムゾーン付きの ISO 8601 形式で書く', () => {
    const invalidDates = events.flatMap((event) =>
      [event.start_at, event.end_at]
        .filter(
          (value) =>
            !ISO_DATE_TIME_WITH_OFFSET.test(value) ||
            Number.isNaN(new Date(value).getTime()),
        )
        .map((value) => `vol.${event.vol}: ${value}`),
    )

    expect(invalidDates).toEqual([])
  })

  it('終了日時は開始日時より後にする', () => {
    const invalidPeriods = events
      .filter(
        (event) =>
          new Date(event.end_at).getTime() <=
          new Date(event.start_at).getTime(),
      )
      .map((event) => `vol.${event.vol}`)

    expect(invalidPeriods).toEqual([])
  })

  it('vol は重複しない', () => {
    const vols = events.map((event) => event.vol)
    const duplicated = vols.filter((vol, index) => vols.indexOf(vol) !== index)

    expect(duplicated).toEqual([])
  })
})
