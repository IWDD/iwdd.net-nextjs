import { describe, expect, it } from 'vitest'

import { getNextEventFromEvents } from '@/lib/getNextEvent'
import type { DataEvent } from '@/types/DataEvents'

describe('getNextEventFromEvents', () => {
  const createEvent = (
    vol: number,
    start_at: string,
    end_at: string,
    cancelled = false,
  ): DataEvent => ({
    vol,
    event_url: `https://example.com/event/${vol}/`,
    start_at,
    end_at,
    place: 'Test Place',
    price: { general: 500, student: 0 },
    hash_tags: ['test'],
    topics: ['Topic'],
    cancelled,
  })

  const now = new Date('2024-02-10T00:00:00.000Z')

  it('これから開催するイベントのうち、開始が最も早いものを返す', () => {
    const events = [
      createEvent(3, '2024-04-13T05:00:00.000Z', '2024-04-13T08:00:00.000Z'),
      createEvent(1, '2024-01-13T05:00:00.000Z', '2024-01-13T08:00:00.000Z'),
      createEvent(2, '2024-03-09T05:00:00.000Z', '2024-03-09T08:00:00.000Z'),
    ]

    expect(getNextEventFromEvents(events, now)?.vol).toBe(2)
  })

  it('中止のイベントは飛ばす', () => {
    const events = [
      createEvent(
        2,
        '2024-03-09T05:00:00.000Z',
        '2024-03-09T08:00:00.000Z',
        true,
      ),
      createEvent(3, '2024-04-13T05:00:00.000Z', '2024-04-13T08:00:00.000Z'),
    ]

    expect(getNextEventFromEvents(events, now)?.vol).toBe(3)
  })

  it('開催中のイベントは終了するまで返す', () => {
    const events = [
      createEvent(1, '2024-02-10T05:00:00.000Z', '2024-02-10T08:00:00.000Z'),
      createEvent(2, '2024-03-09T05:00:00.000Z', '2024-03-09T08:00:00.000Z'),
    ]
    const duringEvent = new Date('2024-02-10T06:00:00.000Z')

    expect(getNextEventFromEvents(events, duringEvent)?.vol).toBe(1)
  })

  it('終了時刻になったイベントは返さない', () => {
    const events = [
      createEvent(1, '2024-02-10T05:00:00.000Z', '2024-02-10T08:00:00.000Z'),
      createEvent(2, '2024-03-09T05:00:00.000Z', '2024-03-09T08:00:00.000Z'),
    ]
    const atEnd = new Date('2024-02-10T08:00:00.000Z')

    expect(getNextEventFromEvents(events, atEnd)?.vol).toBe(2)
  })

  it('すべて終了していれば undefined を返す', () => {
    const events = [
      createEvent(1, '2024-01-13T05:00:00.000Z', '2024-01-13T08:00:00.000Z'),
    ]

    expect(getNextEventFromEvents(events, now)).toBeUndefined()
  })

  it('渡した配列の順序を変えない', () => {
    const events = [
      createEvent(3, '2024-04-13T05:00:00.000Z', '2024-04-13T08:00:00.000Z'),
      createEvent(2, '2024-03-09T05:00:00.000Z', '2024-03-09T08:00:00.000Z'),
    ]

    getNextEventFromEvents(events, now)

    expect(events.map((event) => event.vol)).toEqual([3, 2])
  })

  it('イベントが無ければ undefined を返す', () => {
    expect(getNextEventFromEvents([], now)).toBeUndefined()
  })
})
