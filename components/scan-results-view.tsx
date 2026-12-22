"use client"

import Link from "next/link"
import { BenefitNotice } from "@/components/benefit-notice"
import {
  BodyScanPanel,
  FaceScanPanel,
  FootScanPanel,
  PressureScanPanel,
} from "@/components/scan-metrics"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { SCAN_LABELS, getCategory, type CategoryId } from "@/lib/mock-data"

export function ScanResultsView({ category }: { category: CategoryId }) {
  const meta = getCategory(category)
  if (!meta?.scanResultsHref) return null

  const scanName = SCAN_LABELS[meta.scanType]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            Scan results
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            {meta.label} {scanName.toLowerCase()}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {category === "footwear"
              ? "Foot scan length, width, and last are on file. Open recommended boots matched to this last."
              : category === "wellness"
                ? "Pressure scan plantar load and arch support are on file. Open recommended orthotics and insoles."
                : category === "uniforms"
                  ? "Body scan measurements size program uniform styles."
                  : `Your ${scanName.toLowerCase()} is on file and is used to size ${meta.label.toLowerCase()} recommendations.`}
          </p>
        </div>
        <Badge variant="secondary">
          {meta.scanComplete ? `${scanName} complete` : `${scanName} needed`}
        </Badge>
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
        <Link
          href={meta.scanHref}
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Rescan
        </Link>
      </div>
      {category === "footwear" ? <FootScanPanel /> : null}
      {category === "wellness" ? <PressureScanPanel /> : null}
      {category === "eyewear" ? <FaceScanPanel /> : null}
      {category === "apparel" || category === "uniforms" ? (
        <BodyScanPanel />
      ) : null}
    </div>
  )
}
