import { getStudents } from '@/lib/students'
import { getGrade, getGradeDistribution, getSummary, getTotal } from '@/lib/grade'
import { SummaryCards } from '@/components/summary-cards'
import { GradeChart } from '@/components/grade-chart'
import { StudentTable, type StudentRow } from '@/components/student-table'
import { AddStudentForm } from '@/components/add-student-form'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const students = await getStudents()
  const summary = getSummary(students)
  const distribution = getGradeDistribution(students)
  const rows: StudentRow[] = students.map((s) => {
    const total = getTotal(s)
    return { ...s, total, grade: getGrade(total) }
  })

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-8 md:px-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">성적관리 대시보드</h1>
        <p className="text-sm text-muted-foreground">
          총점 = 중간 30% + 기말 30% + 출석 20% + 과제 20%
        </p>
      </header>

      <SummaryCards {...summary} />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <GradeChart distribution={distribution} total={summary.count} />
        <AddStudentForm />
      </div>

      <StudentTable students={rows} />
    </main>
  )
}
