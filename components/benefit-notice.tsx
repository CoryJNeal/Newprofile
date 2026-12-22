"use client"

import { useProgram } from "@/components/session-provider"
import { PROGRAM_NOT_PROVIDED, type CategoryId } from "@/lib/mock-data"

export function BenefitNotice({ category }: { category: CategoryId }) {
  const { eligibility } = useProgram()
  const info = eligibility[category]
  if (info.inProgram) return null

  return (
    <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
      {PROGRAM_NOT_PROVIDED} You can still complete a scan and shop this
      catalog.
    </p>
  )
}

export function eligibilityBadgeLabel(info: {
  inProgram: boolean
  eligible: boolean
}) {
  if (!info.inProgram) return "Not in program"
  return info.eligible ? "Eligible" : "Not eligible"
}
