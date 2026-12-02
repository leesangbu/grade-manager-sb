import type { Student } from './students'

export type Grade = 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F'

export const GRADES: Grade[] = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']

const GRADE_CUTOFFS: [number, Grade][] = [
  [95, 'A+'],
  [90, 'A'],
  [85, 'B+'],
  [80, 'B'],
  [75, 'C+'],
  [70, 'C'],
  [60, 'D'],
]

type Scores = Pick<Student, 'midterm' | 'final_exam' | 'attendance' | 'assignment'>

export function getTotal(s: Scores): number {
  const total = 0.3 * s.midterm + 0.3 * s.final_exam + 0.2 * s.attendance + 0.2 * s.assignment
  return Math.round(total * 100) / 100
}

export function getGrade(total: number): Grade {
  for (const [cutoff, grade] of GRADE_CUTOFFS) {
    if (total >= cutoff) return grade
  }
  return 'F'
}

export function getGradeDistribution(students: Scores[]): Record<Grade, number> {
  const dist = Object.fromEntries(GRADES.map((g) => [g, 0])) as Record<Grade, number>
  for (const s of students) dist[getGrade(getTotal(s))]++
  return dist
}

export function getSummary(students: Scores[]) {
  const totals = students.map(getTotal)
  const count = totals.length
  if (count === 0) return { count, average: 0, max: 0, min: 0 }
  const average = Math.round((totals.reduce((a, b) => a + b, 0) / count) * 100) / 100
  return { count, average, max: Math.max(...totals), min: Math.min(...totals) }
}
