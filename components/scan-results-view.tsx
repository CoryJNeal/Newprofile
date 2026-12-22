"use client"

import Link from "next/link"
import { BenefitNotice } from "@/components/benefit-notice"
import {
  BodyScanPanel,
  FaceScanPanel,
  FootScanPanel,
} from "@/components/scan-metrics"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { getCategory, type CategoryId } from "@/lib/mock-data"

export function ScanResultsView({ category }: { category: CategoryId }) {
  const meta = getCategory(category)
  if (!meta?.scanResultsHref) return null

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            Scan results
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            {meta.label} scan
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {category === "footwear"
              ? "Footwear scanning is complete. Review the plantar pressure heatmap, then open recommended boots matched to this last."
              : category === "wellness"
                ? "The same foot scan sizes orthotics and insoles. Review arch and pressure, then open recommended wellness styles."
                : `Your ${meta.scanType} scan is on file and is used to size ${meta.label.toLowerCase()} recommendations.`}
          </p>
        </div>
        <Badge variant="secondary">Scan complete</Badge>
      </div>
      <BenefitNotice category={category} />
      <div className="flex flex-wrap gap-2">
        <Link
          href={meta.recommendedHref}
          className={buttonVariants({ size: "sm" })}
        >
          See recommended options
        </Link>
        <Link
          href={meta.catalogHref}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Shop full catalog
        </Link>
        {meta.scanHref ? (
          <Link
            href={meta.scanHref}
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Rescan
          </Link>
        ) : null}
      </div>
      {category === "footwear" ? <FootScanPanel /> : null}
      {category === "wellness" ? <FootScanPanel purpose="wellness" /> : null}
      {category === "eyewear" ? <FaceScanPanel /> : null}
      {category === "apparel" ? <BodyScanPanel /> : null}
    </div>
  )
}
