import { Question } from '@/types'

interface QuestionViewerProps {
  question: Question
  currentIndex: number
  totalQuestions: number
  selectedAnswer: string | null
  onAnswerSelect: (answer: string) => void
  onNext: () => void
  onPrevious: () => void
  onFinish: () => void
  className?: string
}

export default function QuestionViewer({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  onFinish,
  className = ''
}: QuestionViewerProps) {
  const isFirstQuestion = currentIndex === 0
  const isLastQuestion = currentIndex === totalQuestions - 1

  // Debug log
  console.log('QuestionViewer - Question data:', {
    title: question.title,
    alternatives: question.alternatives,
    alternativesLength: question.alternatives?.length,
    hasAlternatives: !!question.alternatives
  })

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      {/* Question Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {currentIndex + 1}ª questão do simulado
            </span>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
              ENEM {question.year} - Q{question.index}
            </span>
            {question.language && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                {question.language.charAt(0).toUpperCase() + question.language.slice(1)}
              </span>
            )}
          </div>
          
          <div className="text-sm text-gray-500">
            <span className="capitalize">{question.discipline.replace('-', ' ')}</span>
            <span className="mx-2">•</span>
            <span>{currentIndex + 1}/{totalQuestions} questões</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Content */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        {/* Question Context */}
        {question.context && (
          <div className="mb-6">
            <div className="prose max-w-none text-gray-800">
              {/* For now, show context as plain text. Later we can parse markdown/HTML */}
              <div dangerouslySetInnerHTML={{ __html: question.context }} />
            </div>
          </div>
        )}

        {/* Question Introduction */}
        {question.alternativesIntroduction && (
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              {question.alternativesIntroduction}
            </h3>
          </div>
        )}

        {/* Answer Options */}
        <div className="space-y-3">
          {question.alternatives && question.alternatives.length > 0 ? question.alternatives.map((alternative) => (
            <div
              key={alternative.letter}
              className={`
                border rounded-lg p-4 cursor-pointer transition-all duration-200
                ${
                  selectedAnswer === alternative.letter
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
              onClick={() => onAnswerSelect(alternative.letter)}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                    ${
                      selectedAnswer === alternative.letter
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }
                  `}
                >
                  {alternative.letter}
                </div>
                
                <div className="flex-1">
                  <p className="text-gray-800">{alternative.text}</p>
                  {alternative.file && (
                    <div className="mt-2">
                      <img
                        src={alternative.file}
                        alt={`Alternativa ${alternative.letter}`}
                        className="max-w-full h-auto rounded border"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-8 text-gray-500">
              <p>Não foi possível carregar as alternativas desta questão.</p>
            </div>
          )}
        </div>

        {/* Answer Status */}
        <div className="mt-6 text-center">
          {selectedAnswer ? (
            <p className="text-green-600 font-medium">
              ✓ Resposta selecionada: {selectedAnswer}
            </p>
          ) : (
            <p className="text-gray-500">
              Selecione uma resposta ou deixe em branco
            </p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onPrevious}
            disabled={isFirstQuestion}
            className={`
              px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors
              ${
                isFirstQuestion
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }
            `}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              {selectedAnswer ? 'Respondida' : 'Não respondida'}
            </p>
          </div>

          {isLastQuestion ? (
            <button
              onClick={onFinish}
              className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              Finalizar Simulado
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={onNext}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              Próxima
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}