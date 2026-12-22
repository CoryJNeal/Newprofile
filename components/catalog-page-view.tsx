"use client"

import { BenefitNotice, eligibilityBadgeLabel } from "@/components/benefit-notice"
import { CatalogSwitcher } from "@/components/catalog-switcher"
import { ProductGrid } from "@/components/product-grid"
import { useProgram } from "@/components/session-provider"
import { Badge } from "@/components/ui/badge"
import { getCategory, type CategoryId } from "@/lib/mock-data"

export function CatalogPageView({
  category,
  recommendedOnly,
}: {
  category: CategoryId
  recommendedOnly: boolean
}) {
  const { employee, eligibility } = useProgram()
  const meta = getCategory(category)
  if (!meta) return null
  const info = eligibility[category]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            {recommendedOnly ? "Recommended options" : "Catalog"}
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            {recommendedOnly
              ? `${meta.label} recommended for you`
              : `${meta.label} catalog`}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {recommendedOnly
              ? `Sized from your scan and limited to styles that meet ${employee.jobTitle} requirements at ${employee.site}.`
              : `${meta.description} Showing styles that meet ${employee.jobTitle} requirements at ${employee.site}.`}
          </p>
        </div>
        <Badge
          variant={
            !info.inProgram
              ? "outline"
              : info.eligible
                ? "default"
                : "destructive"
          }
        >
          {!info.inProgram
            ? eligibilityBadgeLabel(info)
            : info.eligible
              ? info.subsidyLabel
              : `Not eligible until ${info.nextEligibleDate}`}
        </Badge>
      </div>
      <BenefitNotice category={category} />
      <CatalogSwitcher current={category} />
      <ProductGrid category={category} recommendedOnly={recommendedOnly} />
    </div>
  )
}
