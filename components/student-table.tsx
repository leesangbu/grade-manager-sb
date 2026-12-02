'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import type { Student } from '@/lib/students'
import type { Grade } from '@/lib/grade'

export type StudentRow = Student & { total: number; grade: Grade }

export function StudentTable({ students }: { students: StudentRow[] }) {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const filtered = q ? students.filter((s) => s.student_id.includes(q)) : students

  return (
    <section aria-labelledby="student-table-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="student-table-title" className="font-semibold">학생 목록</h2>
        <div className="relative sm:w-64">
          <label htmlFor="student-search" className="sr-only">학번 검색</label>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="student-search"
            type="search"
            inputMode="numeric"
            placeholder="학번 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 w-full rounded-md border bg-background pr-3 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th scope="col" className="py-2 pr-4 font-medium">학번</th>
              <th scope="col" className="py-2 pr-4 font-medium">이름</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">중간</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">기말</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">출석</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">과제</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">총점</th>
              <th scope="col" className="py-2 text-center font-medium">학점</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="py-2 pr-4 font-mono tabular-nums">{s.student_id}</td>
                <td className="py-2 pr-4">{s.name}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{s.midterm}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{s.final_exam}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{s.attendance}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{s.assignment}</td>
                <td className="py-2 pr-4 text-right font-medium tabular-nums">{s.total.toFixed(2)}</td>
                <td className="py-2 text-center">
                  <span
                    className={`inline-flex min-w-9 justify-center rounded-md px-2 py-0.5 text-xs font-semibold ${
                      s.grade === 'F' ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {s.grade}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-muted-foreground">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
