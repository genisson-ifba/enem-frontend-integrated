import { create } from 'zustand'
import { examApi, withErrorHandling } from '@/utils/api'
import { AppState, Exam, ExamDetails, Question } from '@/types'

interface AppStore extends AppState {
  // Actions
  loadExams: () => Promise<void>
  loadExamMetadata: (year: number) => Promise<void>
  loadExamDetails: (year: number) => Promise<void>
  loadQuestion: (year: number, questionId: string) => Promise<void>
  setError: (error: string | null) => void
  clearError: () => void
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  exams: [],
  currentExam: null,
  currentQuestion: null,
  loading: false,
  error: null,

  // Actions
  loadExams: async () => {
    // Only run on client side
    if (typeof window === 'undefined') return
    
    set({ loading: true, error: null })
    
    const result = await withErrorHandling(() => examApi.getAll())
    
    if (result.error) {
      set({ loading: false, error: result.error })
    } else {
      set({ loading: false, exams: result.data || [] })
    }
  },

  loadExamMetadata: async (year: number) => {
    // Only run on client side - FAST loading for lists
    if (typeof window === 'undefined') return
    
    set({ loading: true, error: null })
    
    const result = await withErrorHandling(() => examApi.getMetadata(year))
    
    if (result.error) {
      set({ loading: false, error: result.error })
    } else {
      set({ loading: false, currentExam: result.data || null })
    }
  },

  loadExamDetails: async (year: number) => {
    // Only run on client side - FULL loading (heavy)
    if (typeof window === 'undefined') return
    
    set({ loading: true, error: null })
    
    const result = await withErrorHandling(() => examApi.getDetails(year))
    
    if (result.error) {
      set({ loading: false, error: result.error })
    } else {
      set({ loading: false, currentExam: result.data || null })
    }
  },

  loadQuestion: async (year: number, questionId: string) => {
    // Only run on client side
    if (typeof window === 'undefined') return
    
    set({ loading: true, error: null })
    
    const result = await withErrorHandling(() => examApi.getQuestion(year, questionId))
    
    if (result.error) {
      set({ loading: false, error: result.error })
    } else {
      set({ loading: false, currentQuestion: result.data || null })
    }
  },

  setError: (error: string | null) => {
    set({ error })
  },

  clearError: () => {
    set({ error: null })
  },
}))

// Selectors for better performance
export const useExams = () => useAppStore((state) => state.exams)
export const useCurrentExam = () => useAppStore((state) => state.currentExam)
export const useCurrentQuestion = () => useAppStore((state) => state.currentQuestion)
export const useLoading = () => useAppStore((state) => state.loading)
export const useError = () => useAppStore((state) => state.error)