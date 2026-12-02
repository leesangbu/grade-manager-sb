'use client'

import { useActionState, useEffect, useRef } from 'react'
import { addStudentAction, type FormState } from '@/app/actions'
import { Button } from '@/components/ui/button'

const inputClass =
  'h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring'

const scoreFields = [
  { name: 'midterm', label: '중간고사' },
  { name: 'final_exam', label: '기말고사' },
  { name: 'attendance', label: '출석' },
  { name: 'assignment', label: '과제' },
]

export function AddStudentForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(addStudentAction, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.ok) formRef.current?.reset()
  }, [state])

  return (
    <section aria-labelledby="add-student-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <h2 id="add-student-title" className="font-semibold">학생 추가</h2>
      <form ref={formRef} action={formAction} className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium">이름</label>
            <input id="name" name="name" required maxLength={30} className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="student_id" className="text-sm font-medium">학번</label>
            <input
              id="student_id"
              name="student_id"
              required
              inputMode="numeric"
              pattern="\d{4,12}"
              className={inputClass}
            />
          </div>
          {scoreFields.map((f) => (
            <div key={f.name} className="flex flex-col gap-1.5">
              <label htmlFor={f.name} className="text-sm font-medium">{f.label}</label>
              <input
                id={f.name}
                name={f.name}
                type="number"
                min={0}
                max={100}
                step="any"
                required
                className={inputClass}
              />
            </div>
          ))}
        </div>
        <Button type="submit" disabled={pending} className="mt-1">
          {pending ? '추가 중...' : '추가하기'}
        </Button>
        <p
          role="status"
          aria-live="polite"
          className={`min-h-5 text-sm ${state?.ok ? 'text-muted-foreground' : 'text-destructive'}`}
        >
          {state?.message}
        </p>
      </form>
    </section>
  )
}
