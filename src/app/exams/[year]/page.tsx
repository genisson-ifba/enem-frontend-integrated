'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAppStore, useCurrentExam, useLoading, useError } from '@/stores/useAppStore'
import LoadingSpinner from '@/components/LoadingSpinner'
import ErrorMessage from '@/components/ErrorMessage'

export default function ExamPage() {
  const params = useParams()
  const router = useRouter()
  const year = parseInt(params.year as string)
  
  const currentExam = useCurrentExam()
  const loading = useLoading()
  const error = useError()
  const { loadExamDetails } = useAppStore()

  useEffect(() => {
    if (year) {
      loadExamDetails(year)
    }
  }, [year, loadExamDetails])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Carregando detalhes da prova...</p>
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
            onRetry={() => loadExamDetails(year)}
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

  if (!currentExam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Prova não encontrada
          </h2>
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Voltar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
                {currentExam.title}
              </h1>
              <p className="mt-1 text-gray-600">
                {currentExam.questions.length} questões disponíveis
              </p>
            </div>
            
            <div className="w-16"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total de Questões</h3>
            <p className="text-3xl font-bold text-blue-600">{currentExam.questions.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Disciplinas</h3>
            <p className="text-3xl font-bold text-green-600">{currentExam.disciplines.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Idiomas</h3>
            <p className="text-3xl font-bold text-purple-600">{currentExam.languages.length}</p>
          </div>
        </div>

        {/* Disciplines */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Disciplinas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentExam.disciplines.map((discipline) => (
              <div key={discipline.value} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium text-gray-900">{discipline.label}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {currentExam.questions.filter(q => q.discipline === discipline.value).length} questões
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Questions List */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Questões</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {currentExam.questions.map((question) => (
              <div
                key={`${question.index}-${question.language || 'pt'}`}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => {
                  // Placeholder for future question detail navigation
                  alert(`Questão ${question.index} - ${question.discipline}${question.language ? ` (${question.language})` : ''}`)
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">
                    Q{question.index}
                  </span>
                  {question.language && (
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {question.language.charAt(0).toUpperCase() + question.language.slice(1)}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-gray-600 mb-2">
                  {currentExam.disciplines.find(d => d.value === question.discipline)?.label?.split(' e suas')[0] || question.discipline}
                </p>
                
                <div className="flex items-center text-xs text-gray-500">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Clique para ver
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}