import { notFound } from "next/navigation"
import { CatalogPageView } from "@/components/catalog-page-view"
import { isCategoryId } from "@/lib/mock-data"

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>
  searchParams: Promise<{ view?: string }>
}) {
  const { category: raw } = await params
  const { view } = await searchParams
  if (!isCategoryId(raw)) notFound()

  return (
    <CatalogPageView category={raw} recommendedOnly={view === "recommended"} />
  )
}
