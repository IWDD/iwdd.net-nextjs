import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

export const formatEventDate = (dateString: string, formatString: string) => {
  return dayjs(dateString).tz('Asia/Tokyo').format(formatString)
}
