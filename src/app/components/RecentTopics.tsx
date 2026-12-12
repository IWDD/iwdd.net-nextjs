import { getTopics } from '@/lib/getTopics'

export default function RecentTopics() {
  const topics = getTopics()

  return (
    <>
      <h2 className={'mb-10 text-xl text-iwdd'}>最近話題に出たキーワード</h2>
      <div className={'flex flex-row flex-wrap justify-center gap-2 px-1'}>
        {topics.map((topic) => (
          <span
            key={topic}
            className={
              'rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-800 hover:bg-gray-300'
            }
          >
            {topic}
          </span>
        ))}
      </div>
    </>
  )
}
