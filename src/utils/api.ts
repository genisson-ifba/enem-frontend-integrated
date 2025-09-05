import axios from 'axios'
import { Exam, ExamDetails, Question } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // Increase timeout to 30 seconds for static data loading
  headers: {
    'Content-Type': 'application/json',
  },
})

// Fallback to static data when backend is unavailable
const getStaticData = async (path: string) => {
  if (typeof window === 'undefined') return null
  
  try {
    const response = await fetch(path)
    if (!response.ok) throw new Error('Failed to fetch static data')
    return await response.json()
  } catch (error) {
    console.error('Static data fetch failed:', error)
    return null
  }
}

// API functions with fallback
export const examApi = {
  // Get all exams
  getAll: async (): Promise<Exam[]> => {
    try {
      const response = await api.get('/api/exams')
      return response.data
    } catch (error) {
      console.log('Backend unavailable, trying static data fallback...')
      
      // Fallback: create exam list from available static data
      const staticExams: Exam[] = []
      const years = [2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023]
      
      for (const year of years) {
        try {
          const examData = await getStaticData(`/exams/${year}/details.json`)
          if (examData) {
            staticExams.push({
              year: examData.year,
              title: examData.title,
              disciplines: examData.disciplines || [
                { label: "Linguagens, Códigos e suas Tecnologias", value: "linguagens" },
                { label: "Ciências Humanas e suas Tecnologias", value: "ciencias-humanas" },
                { label: "Ciências da Natureza e suas Tecnologias", value: "ciencias-natureza" },
                { label: "Matemática e suas Tecnologias", value: "matematica" }
              ],
              languages: examData.languages || [
                { label: "Espanhol", value: "espanhol" },
                { label: "Inglês", value: "ingles" }
              ]
            })
          }
        } catch (e) {
          console.log(`Year ${year} not available in static data`)
        }
      }
      
      if (staticExams.length > 0) {
        return staticExams
      }
      
      throw error
    }
  },

  // Get exam metadata only (fast - just question list without content)
  getMetadata: async (year: number): Promise<ExamDetails> => {
    try {
      const response = await api.get(`/api/exams/${year}/metadata`)
      return response.data
    } catch (error) {
      console.log(`Backend metadata unavailable for year ${year}, trying full data...`)
      // Fallback to full data if metadata endpoint doesn't exist
      return examApi.getDetails(year)
    }
  },

  // Get specific exam with questions (heavy - full content)
  getDetails: async (year: number): Promise<ExamDetails> => {
    try {
      const response = await api.get(`/api/exams/${year}`)
      return response.data
    } catch (error) {
      console.log(`Backend unavailable for year ${year}, trying static data fallback...`)
      
      const examData = await getStaticData(`/exams/${year}/details.json`)
      if (examData) {
        return examData
      }
      
      throw error
    }
  },

  // Get specific question
  getQuestion: async (year: number, questionId: string, language?: string): Promise<Question> => {
    try {
      const url = `/api/exams/${year}/questions/${questionId}${language ? `?language=${language}` : ''}`
      const response = await api.get(url)
      return response.data
    } catch (error) {
      console.log(`Backend unavailable for question ${questionId}, trying static data fallback...`)
      
      // Try different folder formats
      const possiblePaths = [
        `/exams/${year}/questions/${questionId}/details.json`,
        `/exams/${year}/questions/${questionId}-espanhol/details.json`,
        `/exams/${year}/questions/${questionId}-ingles/details.json`
      ]
      
      for (const path of possiblePaths) {
        const questionData = await getStaticData(path)
        if (questionData) {
          console.log('Question data loaded from', path, ':', {
            title: questionData.title,
            alternatives: questionData.alternatives,
            alternativesLength: questionData.alternatives?.length
          })
          return questionData
        }
      }
      
      throw error
    }
  },

  // Get multiple questions for simulado
  getQuestions: async (year: number, questionIds: string[]): Promise<{ questions: Question[] }> => {
    try {
      const response = await api.post('/api/simulados/questions', {
        year,
        questionIds
      })
      return response.data
    } catch (error) {
      console.log(`Backend unavailable for simulado, trying static data fallback...`)
      
      const questions: Question[] = []
      
      for (const questionId of questionIds) {
        try {
          const question = await examApi.getQuestion(year, questionId)
          questions.push(question)
        } catch (e) {
          console.log(`Question ${questionId} not found in static data`)
        }
      }
      
      if (questions.length > 0) {
        return { questions }
      }
      
      throw error
    }
  },
}

// Error handling wrapper
export const withErrorHandling = async <T>(
  apiCall: () => Promise<T>
): Promise<{ data?: T; error?: string }> => {
  try {
    const data = await apiCall()
    return { data }
  } catch (error) {
    console.error('API Error:', error)
    if (axios.isAxiosError(error)) {
      return { 
        error: error.response?.data?.error || error.message || 'Network error occurred' 
      }
    }
    return { error: 'An unexpected error occurred' }
  }
}

export default api