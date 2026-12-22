import { notFound } from "next/navigation"
import { ScanResultsView } from "@/components/scan-results-view"
import { getCategory, isCategoryId } from "@/lib/mock-data"

export default async function ScanResultsPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: raw } = await params
  if (!isCategoryId(raw)) notFound()
  const meta = getCategory(raw)
  if (!meta?.scanResultsHref) notFound()

  return <ScanResultsView category={raw} />
}
