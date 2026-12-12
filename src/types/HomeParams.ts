export type HomeParams = {
  event: {
    title: string
    place: string
    date: string
    price: {
      general: string
      student: string
    }
    topics: string[]
    // 次回のイベントが未定のときは申し込み先が無い
    event_url?: string
  }
}
