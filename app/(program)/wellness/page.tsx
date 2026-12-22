import { CatalogSwitcher } from "@/components/catalog-switcher"
import { EligibilityPanel } from "@/components/eligibility-panel"
import { ModuleActions } from "@/components/module-actions"
import { OrderList } from "@/components/order-list"
import { FootScanPanel } from "@/components/scan-metrics"
import { ordersFor } from "@/lib/mock-data"

export default function WellnessPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
          Wellness
        </p>
        <h1 className="text-2xl font-medium tracking-tight">
          Orthotics and wellness
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Wellness is tied to orthotics. Foot scan length, width, arch, and
          plantar pressure size insoles and custom orthotics for your safety
          footwear.
        </p>
      </div>
      <EligibilityPanel category="wellness" />
      <ModuleActions category="wellness" />
      <FootScanPanel purpose="wellness" />
      <OrderList orders={ordersFor("wellness")} />
      <CatalogSwitcher current="wellness" />
    </div>
  )
}
