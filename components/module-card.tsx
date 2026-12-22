"use client"

import Link from "next/link"
import { BenefitNotice } from "@/components/benefit-notice"
import {
  BodyScanPanel,
  FaceScanPanel,
  FootScanPanel,
  PressureScanPanel,
} from "@/components/scan-metrics"
import { useProgram } from "@/components/session-provider"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { SCAN_LABELS, getCategory, type CategoryId } from "@/lib/mock-data"

export function ModuleCard({ category }: { category: CategoryId }) {
  const { eligibility } = useProgram()
  const meta = getCategory(category)
  if (!meta) return null

  const scanned = meta.scanComplete
  const info = eligibility[category]

  return (
    <article className="flex h-full flex-col rounded-xl border bg-background p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-medium">{meta.label}</h3>
        <Badge variant={scanned ? "secondary" : "outline"}>
          {scanned
            ? `${SCAN_LABELS[meta.scanType]} complete`
            : `${SCAN_LABELS[meta.scanType]} needed`}
        </Badge>
      </div>

      {!info.inProgram ? (
        <div className="mt-3">
          <BenefitNotice category={category} />
        </div>
      ) : null}

      <div className="mt-4 flex-1">
        {category === "eyewear" && scanned ? <FaceScanPanel compact /> : null}
        {category === "footwear" && scanned ? <FootScanPanel compact /> : null}
        {category === "wellness" && scanned ? (
          <PressureScanPanel compact />
        ) : null}
        {(category === "apparel" || category === "uniforms") && scanned ? (
          <BodyScanPanel compact />
        ) : null}
        {!scanned ? (
          <p className="text-sm text-muted-foreground">
            No {SCAN_LABELS[meta.scanType].toLowerCase()} is on file yet. Start a
            scan to size recommendations.
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {!scanned ? (
            <Link href={meta.scanHref} className={buttonVariants({ size: "sm" })}>
              Start scan
            </Link>
          ) : (
            <Link href={meta.scanHref} className={buttonVariants({ size: "sm" })}>
              Rescan
            </Link>
          )}
          {scanned ? (
            <Link
              href={meta.scanResultsHref}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Full scan results
            </Link>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={meta.recommendedHref}
            className={buttonVariants({ size: "sm" })}
          >
            See recommended styles
          </Link>
          <Link
            href={meta.catalogHref}
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Shop full catalog
          </Link>
        </div>
      </div>
    </article>
  )
}
