import { useEffect, useState } from 'react'

function read(timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type) => Number(parts.find((p) => p.type === type).value)
  const [h, m, s] = [get('hour'), get('minute'), get('second')]
  return { h, m, s, label: `${h % 12 || 12}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}` }
}

export function useClock(timeZone) {
  const [time, setTime] = useState(() => read(timeZone))
  useEffect(() => {
    const id = setInterval(() => setTime(read(timeZone)), 1000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}
