import { cookies } from 'next/headers'

const FREE_TIER_LIMIT = parseInt(process.env.FREE_TIER_SCAN_LIMIT ?? '3', 10)
const COOKIE_NAME = 'pet_scan_count'
const COOKIE_MONTH_KEY = 'pet_scan_month'

interface ScanLimitResult {
  allowed: boolean
  scansUsed: number
  scansRemaining: number
  limit: number
}

function getCurrentMonthKey(): string {
  const now = new Date()
  return `${now.getFullYear()}-${now.getMonth() + 1}`
}

export async function checkFreeTierLimit(): Promise<ScanLimitResult> {
  const cookieStore = await cookies()
  const currentMonth = getCurrentMonthKey()

  const storedMonth = cookieStore.get(COOKIE_MONTH_KEY)?.value
  const isNewMonth = storedMonth !== currentMonth

  const rawCount = isNewMonth ? '0' : (cookieStore.get(COOKIE_NAME)?.value ?? '0')
  const scansUsed = parseInt(rawCount, 10)

  return {
    allowed: scansUsed < FREE_TIER_LIMIT,
    scansUsed,
    scansRemaining: Math.max(0, FREE_TIER_LIMIT - scansUsed),
    limit: FREE_TIER_LIMIT,
  }
}

export async function incrementScanCount(): Promise<void> {
  const cookieStore = await cookies()
  const currentMonth = getCurrentMonthKey()

  const storedMonth = cookieStore.get(COOKIE_MONTH_KEY)?.value
  const isNewMonth = storedMonth !== currentMonth

  const rawCount = isNewMonth ? '0' : (cookieStore.get(COOKIE_NAME)?.value ?? '0')
  const scansUsed = parseInt(rawCount, 10)

  cookieStore.set(COOKIE_NAME, String(scansUsed + 1), {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 35,
  })

  cookieStore.set(COOKIE_MONTH_KEY, currentMonth, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 35,
  })
}
