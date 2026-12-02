import { supabaseServer, TABLE } from './supabase-server'

export type Student = {
  id: number; name: string; student_id: string
  midterm: number; final_exam: number
  attendance: number; assignment: number
}

export async function getStudents(): Promise<Student[]> {
  const { data, error } = await supabaseServer()
    .from(TABLE).select('*').order('student_id')
  if (error) throw new Error(error.message)
  return data as Student[]
}

export async function createStudent(input: Omit<Student, 'id'>) {
  const { error } = await supabaseServer().from(TABLE).insert(input)
  if (error) throw new Error(error.message)
}