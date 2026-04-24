export type PetType = 'DOG' | 'CAT' | 'OTHER'

export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY'

export interface AnalysisResult {
  condition: string
  severity: Severity
  recommendation: string
  disclaimer: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  meta?: {
    total: number
    page: number
    limit: number
  }
}

export interface ScanFormData {
  petType: PetType
  imageFile: File
}
