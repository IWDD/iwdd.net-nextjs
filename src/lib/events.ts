import data from '@/data.json'
import type { DataEvents } from '@/types/DataEvents'

// as でのキャストと違い、型注釈で受けると data.json の形が DataEvents と
// 食い違ったときに型チェックで検出できる
export const events: DataEvents['events'] = data.events
