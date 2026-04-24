import type { Severity } from '@/types'

interface SeverityBadgeProps {
  severity: Severity
}

const SEVERITY_CONFIG: Record<Severity, { label: string; className: string; icon: string }> = {
  LOW: {
    label: 'Low — Monitor at Home',
    className: 'bg-green-100 text-green-800 border-green-200',
    icon: '✓',
  },
  MEDIUM: {
    label: 'Medium — Vet Appointment This Week',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: '!',
  },
  HIGH: {
    label: 'High — See Vet Within 24-48 Hours',
    className: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: '!!',
  },
  EMERGENCY: {
    label: 'Emergency — Go to Vet NOW',
    className: 'bg-red-100 text-red-800 border-red-200',
    icon: '!!!',
  },
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity]

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border ${config.className}`}
      role="status"
      aria-label={`Severity: ${config.label}`}
    >
      <span aria-hidden="true">{config.icon}</span>
      {config.label}
    </span>
  )
}
