import { Question } from '@/types'

interface SimuladoResultsProps {
  questions: Question[]
  answers: Record<number, string>
  onRestart: () => void
  onGoHome: () => void
  className?: string
}

interface QuestionResult {
  question: Question
  userAnswer: string | null
  isCorrect: boolean
  questionIndex: number
}

export default function SimuladoResults({
  questions,
  answers,
  onRestart,
  onGoHome,
  className = ''
}: SimuladoResultsProps) {
  // Calculate results
  const results: QuestionResult[] = questions.map((question, index) => {
    const userAnswer = answers[index] || null
    const isCorrect = userAnswer === (question?.correctAlternative || '')
    
    return {
      question,
      userAnswer,
      isCorrect,
      questionIndex: index
    }
  })

  const totalQuestions = questions.length
  const answeredQuestions = results.filter(r => r.userAnswer !== null).length
  const correctAnswers = results.filter(r => r.isCorrect).length
  const wrongAnswers = results.filter(r => r.userAnswer && !r.isCorrect).length
  const blankAnswers = totalQuestions - answeredQuestions

  const score = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600'
    if (score >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excelente! 🎉'
    if (score >= 70) return 'Muito bom! 👏'
    if (score >= 60) return 'Bom desempenho! 👍'
    if (score >= 50) return 'Razoável 📚'
    return 'Precisa estudar mais 💪'
  }

  return (
    <div className={`max-w-6xl mx-auto ${className}`}>
      {/* Results Header */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Simulado Concluído!
        </h1>
        
        <div className="mb-6">
          <div className={`text-5xl font-bold mb-2 ${getScoreColor(score)}`}>
            {score.toFixed(1)}%
          </div>
          <p className="text-xl text-gray-600 mb-2">
            {getScoreLabel(score)}
          </p>
          <p className="text-gray-500">
            {correctAnswers} acertos de {totalQuestions} questões
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-gray-700">{totalQuestions}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
            <div className="text-sm text-green-600">Acertos</div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{wrongAnswers}</div>
            <div className="text-sm text-red-600">Erros</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{blankAnswers}</div>
            <div className="text-sm text-yellow-600">Em branco</div>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onRestart}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Refazer Simulado
          </button>
          <button
            onClick={onGoHome}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Voltar ao Início
          </button>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Detalhamento por Questão
        </h2>

        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={`result-${index}`}
              className={`
                border rounded-lg p-4 
                ${result.isCorrect 
                  ? 'border-green-200 bg-green-50' 
                  : result.userAnswer 
                    ? 'border-red-200 bg-red-50' 
                    : 'border-yellow-200 bg-yellow-50'
                }
              `}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-gray-900">
                    Questão {index + 1} do simulado
                  </span>
                  <span className="text-sm font-medium text-blue-600">
                    ENEM {result.question.year} - Q{result.question.index}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {result.question.discipline}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  {result.isCorrect ? (
                    <span className="text-green-600 font-medium">✓ Acertou</span>
                  ) : result.userAnswer ? (
                    <span className="text-red-600 font-medium">✗ Errou</span>
                  ) : (
                    <span className="text-yellow-600 font-medium">○ Em branco</span>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Sua resposta: </span>
                  <span className={result.userAnswer ? 'font-medium' : 'text-gray-500'}>
                    {result.userAnswer || 'Não respondida'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Resposta correta: </span>
                  <span className="font-medium text-green-600">
                    {result.question.correctAlternative}
                  </span>
                </div>
              </div>

              {/* Show question text briefly */}
              {result.question.alternativesIntroduction && (
                <div className="mt-3 text-sm text-gray-600 border-t pt-3">
                  <p className="line-clamp-2">
                    {result.question.alternativesIntroduction}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}