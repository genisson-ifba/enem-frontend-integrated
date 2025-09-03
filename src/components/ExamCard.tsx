import Link from 'next/link'
import { Exam } from '@/types'

interface ExamCardProps {
  exam: Exam
  className?: string
}

export default function ExamCard({ exam, className = '' }: ExamCardProps) {
  const disciplineCount = exam.disciplines.length
  const languageCount = exam.languages.length

  return (
    <Link href={`/exams/${exam.year}`}>
      <div className={`bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">
            {exam.title}
          </h3>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {exam.year}
          </span>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>{disciplineCount} disciplinas</span>
          </div>
          
          {languageCount > 0 && (
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span>{languageCount} idiomas</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {exam.disciplines.slice(0, 2).map((discipline) => (
            <span
              key={discipline.value}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
            >
              {discipline.label.split(' e suas')[0]} {/* Shorten long names */}
            </span>
          ))}
          {exam.disciplines.length > 2 && (
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
              +{exam.disciplines.length - 2} mais
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}