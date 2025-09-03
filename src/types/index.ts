// Types for ENEM data structure
export interface Exam {
  title: string
  year: number
  disciplines: Discipline[]
  languages: Language[]
}

export interface ExamDetails extends Exam {
  questions: Question[]
}

export interface Discipline {
  label: string
  value: string
}

export interface Language {
  label: string
  value: string
}

export interface Question {
  title: string
  index: number
  year: number
  language: string | null
  discipline: string
  context: string
  files: string[]
  correctAlternative: string
  alternativesIntroduction: string
  alternatives: Alternative[]
}

export interface Alternative {
  letter: string
  text: string
  file: string | null
  isCorrect: boolean
}

// Store types
export interface AppState {
  exams: Exam[]
  currentExam: ExamDetails | null
  currentQuestion: Question | null
  loading: boolean
  error: string | null
}

// API response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}