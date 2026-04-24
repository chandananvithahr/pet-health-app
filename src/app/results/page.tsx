'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { SeverityBadge } from '@/components/SeverityBadge'
import type { PetType, AnalysisResult, Severity } from '@/types'

const SCAN_HISTORY_KEY = 'pawscan_history'

interface ScanHistoryEntry {
  id: string
  date: string
  petType: PetType
  result: AnalysisResult
}

const PET_EMOJI: Record<PetType, string> = {
  DOG: '🐶',
  CAT: '🐱',
  OTHER: '🐾',
}

const PET_LABEL: Record<PetType, string> = {
  DOG: 'Dog',
  CAT: 'Cat',
  OTHER: 'Other',
}

const SEVERITY_ORDER: Record<Severity, number> = {
  EMERGENCY: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
}

function formatDate(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function loadHistory(): ScanHistoryEntry[] {
  try {
    const raw = localStorage.getItem(SCAN_HISTORY_KEY)
    if (!raw) return []
    return JSON.parse(raw) as ScanHistoryEntry[]
  } catch {
    return []
  }
}

function clearHistory(): void {
  try {
    localStorage.removeItem(SCAN_HISTORY_KEY)
  } catch {
    // Silently ignore
  }
}

export default function ResultsPage() {
  const [history, setHistory] = useState<ScanHistoryEntry[]>([])
  const [mounted, setMounted] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    setHistory(loadHistory())
    setMounted(true)
  }, [])

  const handleClearAll = () => {
    clearHistory()
    setHistory([])
  }

  const handleRemoveEntry = (id: string) => {
    const updated = history.filter((entry) => entry.id !== id)
    try {
      localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(updated))
    } catch {
      // Silently ignore
    }
    setHistory(updated)
    if (expandedId === id) {
      setExpandedId(null)
    }
  }

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const sortedHistory = [...history].sort(
    (a, b) => SEVERITY_ORDER[a.result.severity] - SEVERITY_ORDER[b.result.severity],
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-green-700 font-bold text-xl hover:text-green-800 transition-colors"
          >
            <span aria-hidden="true">🐾</span>
            PawScan
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/scan" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
              New Scan
            </Link>
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Scan History</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Your past AI health checks — stored locally on this device.
            </p>
          </div>
          {mounted && history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors mt-1 flex-shrink-0"
              aria-label="Clear all scan history"
            >
              Clear All
            </button>
          )}
        </div>

        {!mounted && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {mounted && history.length === 0 && (
          <div className="text-center py-20 space-y-4">
            <div className="text-6xl" aria-hidden="true">🔍</div>
            <h2 className="text-xl font-semibold text-gray-700">No scans yet</h2>
            <p className="text-gray-500 max-w-sm mx-auto">
              Upload a photo of your pet to get your first AI health check. Results will appear here.
            </p>
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-md mt-2"
            >
              <span aria-hidden="true">📷</span>
              Analyze a Photo
            </Link>
          </div>
        )}

        {mounted && sortedHistory.length > 0 && (
          <div className="space-y-4">
            {sortedHistory.map((entry) => {
              const isExpanded = expandedId === entry.id
              return (
                <article
                  key={entry.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpand(entry.id)}
                    className="w-full text-left p-5 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-300"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-2xl flex-shrink-0" aria-hidden="true">
                          {PET_EMOJI[entry.petType]}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">
                            {entry.result.condition}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {PET_LABEL[entry.petType]} &middot; {formatDate(entry.date)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <SeverityBadge severity={entry.result.severity} />
                        <span
                          className="text-gray-400 text-sm transition-transform duration-200"
                          style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          aria-hidden="true"
                        >
                          ▼
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-gray-100 p-5 space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                          Recommendation
                        </p>
                        <p className="text-gray-700 leading-relaxed text-sm">
                          {entry.result.recommendation}
                        </p>
                      </div>

                      <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                        <p className="text-xs text-blue-700 leading-relaxed">
                          <strong className="font-semibold">Disclaimer: </strong>
                          {entry.result.disclaimer}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => handleRemoveEntry(entry.id)}
                          className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
                        >
                          Remove this entry
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}

        {mounted && history.length > 0 && (
          <div className="text-center pt-4">
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-md"
            >
              <span aria-hidden="true">📷</span>
              New Scan
            </Link>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 max-w-sm mx-auto">
          Scan history is stored only on this device and is never uploaded to our servers.
          Upgrade to Pro to access history across devices.
        </p>
      </main>
    </div>
  )
}
