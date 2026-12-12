import data from '@/data.json'
import type { DataEvent, DataEvents } from '@/types/DataEvents'

export const getNextEventFromEvents = (
  events: DataEvents['events'],
  now: Date,
): DataEvent | undefined => {
  // 呼び出し元の配列（import した data.json）を書き換えないよう、コピーを並べ替える
  const sortedEvents = events.toSorted(
    (a, b) => new Date(a.start_at).getTime() - new Date(b.start_at).getTime(),
  )

  // 中止でなく、まだ終了していないイベント（開催中を含む）のうち最初のもの
  return sortedEvents.find(
    (event) =>
      !event.cancelled && new Date(event.end_at).getTime() > now.getTime(),
  )
}

export const getNextEvent = async (): Promise<DataEvent | undefined> => {
  const parsedData = data as DataEvents
  return getNextEventFromEvents(parsedData.events, new Date())
}
