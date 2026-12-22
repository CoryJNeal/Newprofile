"use client"

import Link from "next/link"
import { BenefitNotice } from "@/components/benefit-notice"
import {
  BodyScanPanel,
  FaceScanPanel,
  FootScanPanel,
} from "@/components/scan-metrics"
import { useProgram } from "@/components/session-provider"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { getCategory, type CategoryId } from "@/lib/mock-data"

export function ModuleCard({ category }: { category: CategoryId }) {
  const { eligibility } = useProgram()
  const meta = getCategory(category)
  if (!meta) return null

  const scanned = Boolean(meta.scanComplete)
  const canScan = Boolean(meta.scanHref)
  const info = eligibility[category]

  return (
    <article className="flex h-full flex-col rounded-xl border bg-background p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-medium">{meta.label}</h3>
        {canScan ? (
          <Badge variant={scanned ? "secondary" : "outline"}>
            {scanned ? "Scan complete" : "Scan needed"}
          </Badge>
        ) : (
          <Badge variant="outline">No scan required</Badge>
        )}
      </div>

      {!info.inProgram ? (
        <div className="mt-3">
          <BenefitNotice category={category} />
        </div>
      ) : null}

      <div className="mt-4 flex-1">
        {category === "eyewear" && scanned ? <FaceScanPanel compact /> : null}
        {(category === "footwear" || category === "wellness") && scanned ? (
          <FootScanPanel compact />
        ) : null}
        {category === "apparel" && scanned ? <BodyScanPanel compact /> : null}
        {canScan && !scanned ? (
          <p className="text-sm text-muted-foreground">
            No {meta.scanType} scan is on file yet. Start a scan to size
            recommendations.
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {meta.scanHref && !scanned ? (
            <Link href={meta.scanHref} className={buttonVariants({ size: "sm" })}>
              Start scan
            </Link>
          ) : null}
          {meta.scanHref && scanned ? (
            <Link href={meta.scanHref} className={buttonVariants({ size: "sm" })}>
              Rescan
            </Link>
          ) : null}
          {meta.scanResultsHref && scanned ? (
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
