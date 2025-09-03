import { Suspense } from 'react'
import LoadingSpinner from '@/components/LoadingSpinner'
import SimuladoPageClient from '@/components/SimuladoPageClient'

export default function SimuladoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Carregando simulado...</p>
        </div>
      </div>
    }>
      <SimuladoPageClient />
    </Suspense>
  )
}