import OpenAI from 'openai'

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY environment variable is not configured')
}

export const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const VETERINARY_SYSTEM_PROMPT = `You are a veterinary triage assistant. Analyze the pet photo and identify any visible skin conditions, wounds, or concerns. Be conservative — when in doubt, recommend seeing a vet. Return ONLY valid JSON: { condition: string, severity: 'LOW'|'MEDIUM'|'HIGH'|'EMERGENCY', recommendation: string, disclaimer: string }

Severity scale:
- LOW: Minor issue, monitor at home (e.g., mild dry skin, small scratch)
- MEDIUM: Worth a vet appointment within a week (e.g., persistent rash, mild infection signs)
- HIGH: See a vet within 24-48 hours (e.g., infected wound, severe rash, eye issues)
- EMERGENCY: Go to emergency vet immediately (e.g., deep wounds, signs of severe pain, difficulty breathing)

No markdown fences. No explanation outside the JSON object.`

export const ANALYSIS_USER_PROMPT = (petType: string): string =>
  `Analyze this ${petType.toLowerCase()} photo and identify any visible skin conditions, wounds, eye issues, ear problems, or other health concerns.

Return ONLY a JSON object with this exact structure:
{
  "condition": "Brief name of the identified condition or 'No obvious condition detected'",
  "severity": "LOW" | "MEDIUM" | "HIGH" | "EMERGENCY",
  "recommendation": "Clear, actionable advice for the pet owner (2-3 sentences)",
  "disclaimer": "This analysis is for informational purposes only and is not a substitute for professional veterinary advice. Always consult a licensed veterinarian for proper diagnosis and treatment."
}`
