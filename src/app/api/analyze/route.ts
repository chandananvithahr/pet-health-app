import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { openaiClient, VETERINARY_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT } from '@/lib/openai'
import { checkFreeTierLimit, incrementScanCount } from '@/lib/scan-limit'
import type { ApiResponse, AnalysisResult } from '@/types'

const PetTypeSchema = z.enum(['DOG', 'CAT', 'OTHER'])

const AnalysisResponseSchema = z.object({
  condition: z.string().min(1).max(200),
  severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY']),
  recommendation: z.string().min(1).max(1000),
  disclaimer: z.string().min(1).max(500),
})

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

function buildErrorResponse(message: string, status: number): NextResponse<ApiResponse<never>> {
  return NextResponse.json({ success: false, error: message }, { status })
}

async function fileToBase64(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<AnalysisResult>>> {
  try {
    const scanLimit = await checkFreeTierLimit()
    if (!scanLimit.allowed) {
      return buildErrorResponse(
        `You've used all ${scanLimit.limit} free scans this month. Upgrade to Pro for unlimited scans.`,
        429,
      )
    }

    let formData: FormData
    try {
      formData = await request.formData()
    } catch {
      return buildErrorResponse('Invalid form data. Please try again.', 400)
    }

    const imageFile = formData.get('image')
    const petTypeRaw = formData.get('petType')

    if (!imageFile || !(imageFile instanceof File)) {
      return buildErrorResponse('No image file provided.', 400)
    }

    if (imageFile.size === 0) {
      return buildErrorResponse('Image file is empty.', 400)
    }

    if (imageFile.size > MAX_FILE_SIZE_BYTES) {
      return buildErrorResponse('Image file exceeds the 10 MB size limit.', 400)
    }

    if (!ALLOWED_MIME_TYPES.includes(imageFile.type)) {
      return buildErrorResponse(
        'Unsupported file type. Please upload a JPEG, PNG, WebP, or GIF image.',
        400,
      )
    }

    const petTypeResult = PetTypeSchema.safeParse(petTypeRaw)
    if (!petTypeResult.success) {
      return buildErrorResponse('Invalid pet type. Must be DOG, CAT, or OTHER.', 400)
    }

    const petType = petTypeResult.data
    const base64Image = await fileToBase64(imageFile)
    const mimeType = imageFile.type as 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif'

    const completion = await openaiClient.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 600,
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content: VETERINARY_SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: ANALYSIS_USER_PROMPT(petType),
            },
          ],
        },
      ],
    })

    const rawContent = completion.choices[0]?.message?.content
    if (!rawContent) {
      return buildErrorResponse('No response received from AI. Please try again.', 502)
    }

    let parsedJson: unknown
    try {
      const cleaned = rawContent.replace(/```json\n?|\n?```/g, '').trim()
      parsedJson = JSON.parse(cleaned)
    } catch {
      return buildErrorResponse('AI returned an unexpected response format. Please try again.', 502)
    }

    const validationResult = AnalysisResponseSchema.safeParse(parsedJson)
    if (!validationResult.success) {
      return buildErrorResponse('AI response did not match expected schema. Please try again.', 502)
    }

    await incrementScanCount()

    return NextResponse.json(
      {
        success: true,
        data: validationResult.data,
      },
      { status: 200 },
    )
  } catch (error) {
    if (error instanceof Error && error.message.includes('API key')) {
      return buildErrorResponse('AI service is not configured correctly. Please contact support.', 503)
    }
    return buildErrorResponse('An unexpected error occurred. Please try again later.', 500)
  }
}
