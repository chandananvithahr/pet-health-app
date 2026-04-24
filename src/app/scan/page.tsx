'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { UploadDropzone } from '@/components/UploadDropzone'
import { SeverityBadge } from '@/components/SeverityBadge'
import type { PetType, AnalysisResult } from '@/types'

const SCAN_HISTORY_KEY = 'pawscan_history'

interface ScanHistoryEntry {
  id: string
  date: string
  petType: PetType
  result: AnalysisResult
}

function saveScanToHistory(petType: PetType, result: AnalysisResult): void {
  try {
    const raw = localStorage.getItem(SCAN_HISTORY_KEY)
    const history: ScanHistoryEntry[] = raw ? (JSON.parse(raw) as ScanHistoryEntry[]) : []
    const entry: ScanHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      petType,
      result,
    }
    const updated = [entry, ...history].slice(0, 50)
    localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(updated))
  } catch {
    // localStorage unavailable — silently ignore
  }
}

type ScanState =
  | { status: 'idle' }
  | { status: 'analyzing' }
  | { status: 'success'; result: AnalysisResult }
  | { status: 'error'; message: string }
  | { status: 'limit_reached'; message: string }

const PET_TYPE_OPTIONS: { value: PetType; label: string; emoji: string }[] = [
  { value: 'DOG', label: 'Dog', emoji: '🐶' },
  { value: 'CAT', label: 'Cat', emoji: '🐱' },
  { value: 'OTHER', label: 'Other', emoji: '🐾' },
]

export default function ScanPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [petType, setPetType] = useState<PetType>('DOG')
  const [scanState, setScanState] = useState<ScanState>({ status: 'idle' })

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file)
    setScanState({ status: 'idle' })
  }, [])

  const handlePetTypeChange = useCallback((type: PetType) => {
    setPetType(type)
  }, [])

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      if (!selectedFile) return

      setScanState({ status: 'analyzing' })

      const formData = new FormData()
      formData.append('image', selectedFile)
      formData.append('petType', petType)

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          body: formData,
        })

        const json = await response.json()

        if (!response.ok) {
          if (response.status === 429) {
            setScanState({ status: 'limit_reached', message: json.error ?? 'Scan limit reached.' })
          } else {
            setScanState({ status: 'error', message: json.error ?? 'Analysis failed. Please try again.' })
          }
          return
        }

        if (!json.success || !json.data) {
          setScanState({ status: 'error', message: 'Unexpected response from server.' })
          return
        }

        saveScanToHistory(petType, json.data)
        setScanState({ status: 'success', result: json.data })
      } catch {
        setScanState({ status: 'error', message: 'Network error. Please check your connection and try again.' })
      }
    },
    [selectedFile, petType],
  )

  const handleReset = useCallback(() => {
    setSelectedFile(null)
    setScanState({ status: 'idle' })
  }, [])

  const isAnalyzing = scanState.status === 'analyzing'
  const canSubmit = selectedFile !== null && !isAnalyzing

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-green-700 font-bold text-xl hover:text-green-800 transition-colors">
            <span aria-hidden="true">🐾</span>
            PetCheck AI
          </Link>
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Analyze Your Pet&apos;s Condition</h1>
          <p className="text-gray-600">
            Upload a clear photo and our AI will provide a triage assessment in seconds.
          </p>
        </div>

        {scanState.status !== 'success' && (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-6">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">
                Pet Type
              </label>
              <div className="flex gap-3">
                {PET_TYPE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handlePetTypeChange(option.value)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-4 rounded-xl border-2 font-medium text-sm transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-green-300 ${
                      petType === option.value
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:bg-green-50'
                    }`}
                    aria-pressed={petType === option.value}
                  >
                    <span className="text-2xl" aria-hidden="true">{option.emoji}</span>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">
                Pet Photo
              </label>
              <UploadDropzone
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
                disabled={isAnalyzing}
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-300 ${
                canSubmit
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              aria-busy={isAnalyzing}
            >
              {isAnalyzing ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analisando sua foto...
                </span>
              ) : (
                'Analyze Photo'
              )}
            </button>

            {scanState.status === 'error' && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-4" role="alert">
                <p className="text-sm text-red-700 font-medium flex items-center gap-2">
                  <span aria-hidden="true">⚠</span>
                  {scanState.message}
                </p>
              </div>
            )}

            {scanState.status === 'limit_reached' && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 space-y-3" role="alert">
                <p className="text-sm text-amber-800 font-semibold flex items-center gap-2">
                  <span aria-hidden="true">🔒</span>
                  {scanState.message}
                </p>
                <Link
                  href="/#pricing"
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
                >
                  Upgrade to Pro — $9.99/mo
                </Link>
              </div>
            )}
          </form>
        )}

        {scanState.status === 'success' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Analysis Result</h2>
                  <p className="text-sm text-gray-500 mt-0.5">AI-powered veterinary triage</p>
                </div>
                <SeverityBadge severity={scanState.result.severity} />
              </div>

              <div className="border-t border-gray-100 pt-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    Identified Condition
                  </p>
                  <p className="text-lg font-semibold text-gray-900">{scanState.result.condition}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    Recommendation
                  </p>
                  <p className="text-gray-700 leading-relaxed">{scanState.result.recommendation}</p>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
                <p className="text-xs text-blue-700 leading-relaxed">
                  <strong className="font-semibold">Disclaimer: </strong>
                  {scanState.result.disclaimer}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleReset}
                className="flex-1 py-3.5 px-6 rounded-xl font-semibold text-green-700 border-2 border-green-600 hover:bg-green-50 transition-colors focus:outline-none focus:ring-4 focus:ring-green-300"
              >
                Scan Another Photo
              </button>
              <Link
                href="/results"
                className="flex-1 py-3.5 px-6 rounded-xl font-semibold text-center bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200 transition-colors"
              >
                View Scan History
              </Link>
              <Link
                href="/pricing"
                className="flex-1 py-3.5 px-6 rounded-xl font-semibold text-center bg-green-600 hover:bg-green-700 text-white shadow-md transition-colors"
              >
                Upgrade for Unlimited Scans
              </Link>
            </div>
          </div>
        )}

        <div className="text-center">
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            For informational purposes only. Not a substitute for professional veterinary advice.
            In case of emergency, contact your vet immediately.
          </p>
        </div>
      </main>
    </div>
  )
}
