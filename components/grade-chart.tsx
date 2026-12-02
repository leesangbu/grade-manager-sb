import { GRADES, type Grade } from '@/lib/grade'

type Props = { distribution: Record<Grade, number>; total: number }

export function GradeChart({ distribution, total }: Props) {
  const maxCount = Math.max(1, ...GRADES.map((g) => distribution[g]))

  return (
    <section aria-labelledby="grade-chart-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div>
        <h2 id="grade-chart-title" className="font-semibold">학점 분포</h2>
        <p className="text-sm text-muted-foreground">총 {total}명</p>
      </div>
      <ul className="flex h-64 items-end gap-2 sm:gap-4" role="list">
        {GRADES.map((grade) => {
          const count = distribution[grade]
          const height = (count / maxCount) * 100
          return (
            <li
              key={grade}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              aria-label={`${grade}: ${count}명`}
            >
              <span className="text-sm font-medium tabular-nums">{count}</span>
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-md bg-primary transition-all"
                  style={{ height: `${height}%`, minHeight: count > 0 ? 4 : 0 }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{grade}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
