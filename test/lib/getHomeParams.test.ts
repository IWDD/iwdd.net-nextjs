import { describe, expect, it } from 'vitest'

import { getHomeParams } from '@/lib/getHomeParams'
import type { DataEvent } from '@/types/DataEvents'

describe('getHomeParams', () => {
  it('イベントの情報を表示用に整形する', () => {
    const event: DataEvent = {
      vol: 208,
      event_url: 'https://iwdd.connpass.com/event/284494/',
      start_at: '2024-06-08T05:00:00.000Z',
      end_at: '2024-06-08T08:00:00.000Z',
      place: 'アイーナ 816部屋',
      price: { general: 500, student: 0 },
      hash_tags: ['iwdd'],
      topics: ['Llama', 'RubyKaigi'],
    }

    expect(getHomeParams(event)).toEqual({
      event: {
        title: 'IWDD (vol.208)',
        place: 'アイーナ 816部屋',
        date: '2024.06.08 14:00 - 17:00',
        price: { general: '500円', student: '無料' },
        topics: ['Llama', 'RubyKaigi'],
        event_url: 'https://iwdd.connpass.com/event/284494/',
      },
    })
  })

  describe('次回のイベントが未定のとき', () => {
    it('参加費を「未定」と表示する', () => {
      expect(getHomeParams(undefined).event.price).toEqual({
        general: '未定',
        student: '未定',
      })
    })

    it('申し込み先の URL を持たない', () => {
      expect(getHomeParams(undefined).event.event_url).toBeUndefined()
    })
  })
})
