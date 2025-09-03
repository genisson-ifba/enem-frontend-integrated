import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Exam } from '@/types'

interface ExamFiltersProps {
  exams: Exam[]
  onFilteredExams: (filteredExams: Exam[], hasActiveFilters: boolean) => void
  className?: string
}

export default function ExamFilters({ exams, onFilteredExams, className = '' }: ExamFiltersProps) {
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all')

  // Get unique years and disciplines
  const years = Array.from(new Set(exams.map(exam => exam.year)))
    .sort((a, b) => b - a) // Most recent first

  const allDisciplines = Array.from(
    new Set(
      exams.flatMap(exam => 
        exam.disciplines.map(discipline => ({
          value: discipline.value,
          label: discipline.label
        }))
      ).map(d => JSON.stringify(d))
    )
  ).map(d => JSON.parse(d))

  const handleYearChange = (year: string) => {
    setSelectedYear(year)
    applyFilters(year, selectedDiscipline)
  }

  const handleDisciplineChange = (discipline: string) => {
    setSelectedDiscipline(discipline)
    applyFilters(selectedYear, discipline)
  }

  const applyFilters = (year: string, discipline: string) => {
    const hasFilters = year !== 'all' || discipline !== 'all'
    let filtered = exams

    // Filter by year
    if (year !== 'all') {
      filtered = filtered.filter(exam => exam.year.toString() === year)
    }

    // Filter by discipline (check if exam has the discipline)
    if (discipline !== 'all') {
      filtered = filtered.filter(exam => 
        exam.disciplines.some(d => d.value === discipline)
      )
    }

    onFilteredExams(filtered, hasFilters)
  }

  const clearFilters = () => {
    setSelectedYear('all')
    setSelectedDiscipline('all')
    onFilteredExams([], false) // Clear results when clearing filters
  }

  const hasActiveFilters = selectedYear !== 'all' || selectedDiscipline !== 'all'

  const startSimulado = () => {
    const params = new URLSearchParams()
    
    if (selectedYear !== 'all') {
      params.append('year', selectedYear)
    }
    
    if (selectedDiscipline !== 'all') {
      params.append('discipline', selectedDiscipline)
    }
    
    router.push(`/simulado?${params.toString()}`)
  }

  return (
    <div className={`bg-white p-6 rounded-lg shadow-sm ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          {/* Year Filter */}
          <div className="flex-1">
            <label htmlFor="year-select" className="block text-sm font-medium text-gray-700 mb-2">
              Ano da Prova
            </label>
            <select
              id="year-select"
              value={selectedYear}
              onChange={(e) => handleYearChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os anos</option>
              {years.map(year => (
                <option key={year} value={year.toString()}>
                  ENEM {year}
                </option>
              ))}
            </select>
          </div>

          {/* Discipline Filter */}
          <div className="flex-1">
            <label htmlFor="discipline-select" className="block text-sm font-medium text-gray-700 mb-2">
              Disciplina
            </label>
            <select
              id="discipline-select"
              value={selectedDiscipline}
              onChange={(e) => handleDisciplineChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas as disciplinas</option>
              {allDisciplines.map(discipline => (
                <option key={discipline.value} value={discipline.value}>
                  {discipline.label.split(' e suas')[0]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-end gap-3">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Limpar filtros
            </button>
          )}
          
          <button
            onClick={startSimulado}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Iniciar Simulado
          </button>
        </div>
      </div>

      {/* Active filters display */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedYear !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              ENEM {selectedYear}
              <button
                onClick={() => handleYearChange('all')}
                className="ml-1 inline-flex items-center p-0.5 rounded-full text-blue-400 hover:text-blue-600"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </span>
          )}
          
          {selectedDiscipline !== 'all' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              {allDisciplines.find(d => d.value === selectedDiscipline)?.label.split(' e suas')[0]}
              <button
                onClick={() => handleDisciplineChange('all')}
                className="ml-1 inline-flex items-center p-0.5 rounded-full text-green-400 hover:text-green-600"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
}