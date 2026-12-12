import data from '@/data.json'
import type { DataEvents } from '@/types/DataEvents'

// as でのキャストと違い、型注釈で受けると必須のキーの欠落や型の誤りを型チェックで検出できる。
// JSON の余分なキー（任意のキーの書き間違い）や日時の書式は test/lib/events.test.ts で検査する
export const events: DataEvents['events'] = data.events
