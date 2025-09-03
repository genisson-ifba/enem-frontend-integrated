'use client'

import { useEffect, useState } from 'react'
import { useAppStore, useExams, useLoading, useError } from '@/stores/useAppStore'
import ExamCard from '@/components/ExamCard'
import ExamFilters from '@/components/ExamFilters'
import LoadingSpinner from '@/components/LoadingSpinner'
import ErrorMessage from '@/components/ErrorMessage'
import { Exam } from '@/types'

export default function Home() {
  const exams = useExams()
  const loading = useLoading()
  const error = useError()
  const { loadExams } = useAppStore()
  
  const [filteredExams, setFilteredExams] = useState<Exam[]>([])
  const [hasActiveFilters, setHasActiveFilters] = useState(false)

  useEffect(() => {
    loadExams()
  }, [loadExams])

  // Don't show exams initially - only after filtering
  useEffect(() => {
    // Don't auto-show exams when they load
    // setFilteredExams(exams)
  }, [exams])

  const handleFilteredExams = (filtered: Exam[], hasFilters: boolean) => {
    setFilteredExams(filtered)
    setHasActiveFilters(hasFilters)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Carregando provas do ENEM...</p>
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
            onRetry={loadExams}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Simulador ENEM
            </h1>
            <p className="mt-2 text-gray-600">
              Explore as provas do ENEM de {exams.length > 0 ? `${Math.min(...exams.map(e => e.year))} a ${Math.max(...exams.map(e => e.year))}` : 'todos os anos'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {filteredExams.length} {filteredExams.length === 1 ? 'prova encontrada' : 'provas encontradas'}
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        {exams.length > 0 && (
          <ExamFilters 
            exams={exams} 
            onFilteredExams={handleFilteredExams}
            className="mb-8"
          />
        )}

        {/* Results */}
        {exams.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500">Nenhuma prova encontrada</p>
          </div>
        ) : !hasActiveFilters ? (
          // Debug: console.log('Showing motivational - hasActiveFilters:', hasActiveFilters),
          /* Initial motivational message */
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 text-center border border-blue-100">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Descubra seu potencial no ENEM! 🚀
                </h2>
                <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                  Selecione um ano e disciplina acima para começar sua jornada de autoavaliação. 
                  Identifique seus pontos fortes e áreas que precisam de mais atenção.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Identifique Pontos Fortes</h3>
                  <p className="text-sm text-gray-600">
                    Descubra em quais disciplinas você já tem bom desempenho
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Áreas de Melhoria</h3>
                  <p className="text-sm text-gray-600">
                    Identifique onde precisa focar mais seus estudos
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Pratique Estratégico</h3>
                  <p className="text-sm text-gray-600">
                    Faça simulados direcionados para seu perfil
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-semibold text-blue-600 mr-1">{exams.length}</span>
                  provas disponíveis
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-semibold text-green-600 mr-1">
                    {(() => {
                      // Get unique disciplines across all exams
                      const uniqueDisciplines = new Set()
                      exams.forEach(e => e.disciplines.forEach(d => uniqueDisciplines.add(d.value)))
                      return uniqueDisciplines.size
                    })()}
                  </span>
                  disciplinas
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="font-semibold text-purple-600 mr-1">
                    {Math.max(...exams.map(e => e.year)) - Math.min(...exams.map(e => e.year)) + 1}
                  </span>
                  anos de provas
                </div>
              </div>
            </div>
          </div>
        ) : filteredExams.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma prova encontrada</h3>
            <p className="text-gray-500">Tente ajustar os filtros para encontrar outras provas.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <ExamCard key={exam.year} exam={exam} />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 Simulador ENEM - Preparação para o futuro
          </p>
        </div>
      </footer>
    </div>
  )
}
