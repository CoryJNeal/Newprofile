"use client"

import Link from "next/link"
import { eligibilityBadgeLabel } from "@/components/benefit-notice"
import { useProgram } from "@/components/session-provider"
import { Badge } from "@/components/ui/badge"
import {
  CATEGORY_IDS,
  SCAN_LABELS,
  categories,
  scanCapturedOn,
  standingLine,
} from "@/lib/mock-data"

export function EligibilityStanding() {
  const { eligibility } = useProgram()

  return (
    <div className="mt-5">
      <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
        Standing eligibility
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {CATEGORY_IDS.map((id) => {
          const meta = categories.find((c) => c.id === id)
          const info = eligibility[id]
          if (!meta) return null
          return (
            <Link
              key={id}
              href={meta.moduleHref}
              className="rounded-lg border bg-zinc-50/80 px-3 py-3 transition-colors hover:border-foreground/20 hover:bg-zinc-100 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium">{meta.label}</p>
                <Badge
                  variant={
                    !info.inProgram
                      ? "outline"
                      : info.eligible
                        ? "default"
                        : "destructive"
                  }
                >
                  {eligibilityBadgeLabel(info)}
                </Badge>
              </div>
              {info.inProgram && info.kind === "allotment" && info.allotment ? (
                <ul className="mt-2 space-y-0.5 text-sm text-muted-foreground">
                  {info.allotment.map((line) => (
                    <li key={line.label}>
                      {line.remaining} of {line.allowed} {line.label}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  {standingLine(info)}
                </p>
              )}
              {info.inProgram ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Next cycle {info.nextEligibleDate}
                </p>
              ) : null}
              <p className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  Employee eligibility:
                </span>{" "}
                {!info.inProgram
                  ? "Not in program"
                  : info.eligible
                    ? "Eligible"
                    : "Not eligible"}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {SCAN_LABELS[meta.scanType]}:
                </span>{" "}
                {meta.scanComplete
                  ? `Complete · ${scanCapturedOn(meta.scanType)}`
                  : "Needed"}
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
