'use client'

import { useRef, useState, useCallback } from 'react'

interface UploadDropzoneProps {
  onFileSelect: (file: File) => void
  selectedFile: File | null
  disabled?: boolean
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE_MB = 10

function validateFile(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return 'Please upload a JPEG, PNG, WebP, or GIF image.'
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `File must be under ${MAX_SIZE_MB} MB.`
  }
  return null
}

export function UploadDropzone({ onFileSelect, selectedFile, disabled = false }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFile = useCallback(
    (file: File) => {
      const error = validateFile(file)
      if (error) {
        setValidationError(error)
        return
      }
      setValidationError(null)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      onFileSelect(file)
    },
    [onFileSelect],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragOver(false)
      if (disabled) return
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [disabled, handleFile],
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false)
  }, [])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) handleFile(file)
    },
    [handleFile],
  )

  const handleClick = useCallback(() => {
    if (!disabled) inputRef.current?.click()
  }, [disabled])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        handleClick()
      }
    },
    [handleClick],
  )

  const baseClasses =
    'relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-300'

  const stateClasses = disabled
    ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'
    : isDragOver
      ? 'border-green-400 bg-green-50 scale-[1.02]'
      : selectedFile
        ? 'border-green-400 bg-green-50'
        : 'border-gray-300 bg-white hover:border-green-400 hover:bg-green-50'

  return (
    <div className="space-y-2">
      <div
        className={`${baseClasses} ${stateClasses}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload pet photo"
        aria-disabled={disabled}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleInputChange}
          disabled={disabled}
          aria-hidden="true"
        />

        {previewUrl && selectedFile ? (
          <div className="space-y-3">
            <img
              src={previewUrl}
              alt="Selected pet photo preview"
              className="mx-auto max-h-48 rounded-xl object-contain shadow-md"
            />
            <p className="text-sm text-gray-600 font-medium">{selectedFile.name}</p>
            <p className="text-xs text-green-600">Click or drag to replace</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-5xl" aria-hidden="true">
              📷
            </div>
            <div>
              <p className="text-base font-semibold text-gray-700">
                Drag & drop a photo here
              </p>
              <p className="text-sm text-gray-500 mt-1">or click to browse your files</p>
            </div>
            <p className="text-xs text-gray-400">JPEG, PNG, WebP, GIF — up to 10 MB</p>
          </div>
        )}
      </div>

      {validationError && (
        <p className="text-sm text-red-600 flex items-center gap-1" role="alert">
          <span aria-hidden="true">⚠</span> {validationError}
        </p>
      )}
    </div>
  )
}
