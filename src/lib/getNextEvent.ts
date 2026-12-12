import dayjs from 'dayjs'

import data from '@/data.json'
import type { DataEvent, DataEvents } from '@/types/DataEvents'

export const getNextEventFromEvents = (
  events: DataEvents['events'],
  now: Date,
): DataEvent | undefined => {
  // Sort events by start_at date
  const sortedEvents = events.sort((a, b) =>
    dayjs(a.start_at).isAfter(dayjs(b.start_at)) ? 1 : -1,
  )

  // 中止でなく、まだ終了していないイベント（開催中を含む）のうち最初のもの
  return sortedEvents.find(
    (event) => !event.cancelled && dayjs(event.end_at).isAfter(now),
  )
}

export const getNextEvent = async (): Promise<DataEvent | undefined> => {
  const parsedData = data as DataEvents
  return getNextEventFromEvents(parsedData.events, new Date())
}
