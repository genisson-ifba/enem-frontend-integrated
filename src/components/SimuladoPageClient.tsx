'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAppStore, useExams } from '@/stores/useAppStore'
import { Question } from '@/types'
import { examApi, withErrorHandling } from '@/utils/api'
import LoadingSpinner from '@/components/LoadingSpinner'
import ErrorMessage from '@/components/ErrorMessage'
import QuestionViewer from '@/components/QuestionViewer'
import SimuladoResults from '@/components/SimuladoResults'

export default function SimuladoPageClient() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const exams = useExams()
  const { loadExams } = useAppStore()
  
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [isFinished, setIsFinished] = useState(false)
  
  const year = searchParams.get('year')
  const discipline = searchParams.get('discipline')

  const loadFilteredQuestions = async () => {
    if (typeof window === 'undefined') return
    
    setLoading(true)
    setError(null)

    try {
      let allQuestions: Question[] = []

      // Filter exams based on parameters
      let filteredExams = exams

      if (year && year !== 'all') {
        filteredExams = filteredExams.filter(exam => exam.year.toString() === year)
      }

      if (discipline && discipline !== 'all') {
        filteredExams = filteredExams.filter(exam => 
          exam.disciplines.some(d => d.value === discipline)
        )
      }

      // Load questions from each filtered exam
      for (const exam of filteredExams) {
        const result = await withErrorHandling(() => examApi.getDetails(exam.year))
        
        if (result.data) {
          let examQuestions = result.data.questions

          // Apply discipline filter to questions if specified
          if (discipline && discipline !== 'all') {
            examQuestions = examQuestions.filter(q => q.discipline === discipline)
          }

          // Load all questions for the selected discipline

          // Load full question data with alternatives for each question
          const fullQuestions = []
          console.log(`Loading ${examQuestions.length} questions for ${exam.year}...`)
          
          for (let i = 0; i < examQuestions.length; i++) {
            const question = examQuestions[i]
            try {
              console.log(`Loading question ${i + 1}/${examQuestions.length}: Q${question.index} from ${exam.year}`)
              const fullQuestion = await examApi.getQuestion(exam.year, question.index.toString(), question.language || undefined)
              if (fullQuestion.alternatives && fullQuestion.alternatives.length > 0) {
                fullQuestions.push(fullQuestion)
              } else {
                console.warn(`Question ${question.index} has no alternatives, skipping`)
              }
            } catch (error) {
              console.error(`Failed to load question ${question.index}:`, error)
              // Skip questions that fail to load instead of using fallback
            }
          }

          console.log(`Successfully loaded ${fullQuestions.length} questions with alternatives`)
          allQuestions = [...allQuestions, ...fullQuestions]
        }
      }

      // Sort questions by year and index
      allQuestions.sort((a, b) => {
        if (a.year !== b.year) return b.year - a.year // Most recent first
        return a.index - b.index
      })

      console.log('Loaded questions:', allQuestions.length, 'First question:', allQuestions[0])
      setQuestions(allQuestions)
    } catch (err) {
      setError('Erro ao carregar questões')
      console.error('Error loading filtered questions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (exams.length === 0) {
      loadExams()
    }
  }, [exams.length, loadExams])

  useEffect(() => {
    if (exams.length > 0) {
      loadFilteredQuestions()
    }
  }, [year, discipline, exams])

  const getFilterDescription = () => {
    const parts = []
    
    if (year && year !== 'all') {
      parts.push(`ENEM ${year}`)
    } else {
      parts.push('Todas as provas')
    }
    
    if (discipline && discipline !== 'all') {
      const disciplineObj = exams
        .flatMap(e => e.disciplines)
        .find(d => d.value === discipline)
      
      if (disciplineObj) {
        parts.push(disciplineObj.label.split(' e suas')[0])
      }
    }
    
    return parts.join(' - ')
  }

  const handleAnswerSelect = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: answer
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleFinish = () => {
    setIsFinished(true)
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setAnswers({})
    setIsFinished(false)
  }

  const handleGoHome = () => {
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Carregando questões filtradas...</p>
          <p className="mt-2 text-sm text-gray-500">
            Carregando todas as questões da disciplina com alternativas completas
          </p>
          <p className="mt-2 text-xs text-gray-400">
            Isso pode levar alguns segundos...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <ErrorMessage 
            message={error} 
            onRetry={loadFilteredQuestions}
          />
          <div className="mt-4 text-center">
            <button
              onClick={() => router.back()}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Voltar
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Show results if finished
  if (isFinished) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <SimuladoResults
          questions={questions}
          answers={answers}
          onRestart={handleRestart}
          onGoHome={handleGoHome}
        />
      </div>
    )
  }

  // Show question viewer if we have questions
  if (questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex]
    
    // Debug: check if current question is valid
    if (!currentQuestion) {
      console.error('Current question is undefined:', { currentQuestionIndex, questionsLength: questions.length })
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 mb-4">Erro: Questão não encontrada</p>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Voltar
            </button>
          </div>
        </div>
      )
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.back()}
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Sair do Simulado
              </button>
              
              <div className="text-center flex-1">
                <h1 className="text-2xl font-bold text-gray-900">
                  Simulado - {getFilterDescription()}
                </h1>
              </div>
              
              <div className="w-32"></div>
            </div>
          </div>
        </header>

        <main className="py-8">
          <QuestionViewer
            question={currentQuestion}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedAnswer={answers[currentQuestionIndex] || null}
            onAnswerSelect={handleAnswerSelect}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onFinish={handleFinish}
            className="px-4 sm:px-6 lg:px-8"
          />
        </main>
      </div>
    )
  }

  // Show empty state
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar
            </button>
            
            <div className="text-center flex-1">
              <h1 className="text-3xl font-bold text-gray-900">
                Simulado Personalizado
              </h1>
              <p className="mt-1 text-gray-600">
                {getFilterDescription()}
              </p>
            </div>
            
            <div className="w-16"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma questão encontrada</h3>
          <p className="text-gray-500">Tente ajustar os filtros para encontrar questões.</p>
        </div>
      </main>
    </div>
  )
}