import { useContributions } from '../hooks/useContributions'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// Splits a flat list of days into columns that each run sunday to saturday.
function toWeeks(days) {
  const pad = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const cells = [...Array(pad).fill(null), ...days]
  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

function monthLabels(weeks) {
  const labels = []
  let previous = -1
  weeks.forEach((week, i) => {
    const first = week.find(Boolean)
    const month = Number(first.date.slice(5, 7)) - 1
    if (month === previous) return
    // Too close to the last label: the earlier one was only a sliver of a month.
    if (labels.length && i - labels.at(-1).at < 3) labels.pop()
    labels.push({ at: i, text: MONTHS[month] })
    previous = month
  })
  return labels.filter((l) => l.at < weeks.length - 2)
}

export default function ContributionGrid({ handle }) {
  const { status, total, days } = useContributions(handle)
  const profile = (
    <a className="link link-quiet" href={`https://github.com/${handle}`} target="_blank" rel="noreferrer">
      @{handle}
    </a>
  )

  if (status === 'failed') {
    return <p className="graph-line">the contribution graph is napping. see it on github at {profile}</p>
  }
  if (status === 'loading') return <div className="graph graph-loading" aria-hidden="true" />

  const weeks = toWeeks(days)
  return (
    <div className="graph">
      <p className="graph-line">
        {total.toLocaleString('en')} contributions in the last year {profile}
      </p>
      <div className="graph-scroll">
        <div className="graph-body" role="img" aria-label={`${total} github contributions in the last year`} style={{ '--weeks': weeks.length }}>
          <div className="graph-months" aria-hidden="true">
            {monthLabels(weeks).map((m) => (
              <span key={m.at} style={{ '--at': m.at }}>
                {m.text}
              </span>
            ))}
          </div>
          <div className="graph-cells">
            {weeks.map((week, w) =>
              week.map(
                (day, d) =>
                  day && (
                    <i
                      key={day.date}
                      data-level={day.level}
                      data-label={`${day.count || 'no'} contribution${day.count === 1 ? '' : 's'}, ${MONTHS[day.date.slice(5, 7) - 1]} ${Number(day.date.slice(8))}`}
                      style={{ gridColumn: w + 1, gridRow: d + 1, '--d': (weeks.length - w) * 8 + d * 5 }}
                    />
                  ),
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
