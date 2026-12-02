'use server'

import { revalidatePath } from 'next/cache'
import { createStudent, getStudents } from '@/lib/students'

export type FormState = { ok: boolean; message: string } | null

const SCORE_FIELDS = [
  ['midterm', '중간고사'],
  ['final_exam', '기말고사'],
  ['attendance', '출석'],
  ['assignment', '과제'],
] as const

export async function addStudentAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get('name') ?? '').trim()
  const student_id = String(formData.get('student_id') ?? '').trim()

  if (!name || name.length > 30) return { ok: false, message: '이름을 1~30자로 입력해주세요.' }
  if (!/^\d{4,12}$/.test(student_id)) return { ok: false, message: '학번은 4~12자리 숫자여야 합니다.' }

  const scores = {} as Record<(typeof SCORE_FIELDS)[number][0], number>
  for (const [key, label] of SCORE_FIELDS) {
    const raw = String(formData.get(key) ?? '').trim()
    const value = Number(raw)
    if (raw === '' || !Number.isFinite(value) || value < 0 || value > 100) {
      return { ok: false, message: `${label} 점수는 0~100 사이 숫자여야 합니다.` }
    }
    scores[key] = value
  }

  const existing = await getStudents()
  if (existing.some((s) => s.student_id === student_id)) {
    return { ok: false, message: '이미 등록된 학번입니다.' }
  }

  await createStudent({ name, student_id, ...scores })
  revalidatePath('/')
  return { ok: true, message: `${name} 학생이 추가되었습니다.` }
}
