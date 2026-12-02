import { Users, Calculator, TrendingUp, TrendingDown } from 'lucide-react'

type Props = { count: number; average: number; max: number; min: number }

export function SummaryCards({ count, average, max, min }: Props) {
  const items = [
    { label: '수강인원', value: `${count}명`, icon: Users },
    { label: '평균', value: average.toFixed(2), icon: Calculator },
    { label: '최고', value: max.toFixed(2), icon: TrendingUp },
    { label: '최저', value: min.toFixed(2), icon: TrendingDown },
  ]

  return (
    <section aria-label="요약 통계" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex flex-col gap-3 rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{label}</span>
            <Icon className="size-4" aria-hidden="true" />
          </div>
          <p className="text-3xl font-semibold tabular-nums">{value}</p>
        </div>
      ))}
    </section>
  )
}
