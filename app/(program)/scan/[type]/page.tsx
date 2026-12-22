import { notFound } from "next/navigation"
import { ScanCapture } from "@/components/scan-capture"
import type { ScanType } from "@/lib/mock-data"

const scans: Record<
  ScanType,
  { title: string; backHref: string; body: string; steps: string[] }
> = {
  face: {
    title: "Face scanner",
    backHref: "/eyewear",
    body: "Hold the device at eye level. The scan captures pupillary distance, face width, and temple length for Z87.1 frame fit.",
    steps: [
      "Remove glasses and hats",
      "Look straight at the camera",
      "Turn slowly left, then right",
    ],
  },
  foot: {
    title: "Foot scanner",
    backHref: "/footwear",
    body: "Stand evenly on the scan plate. The mock captures length, width, arch, and last for safety-boot matching.",
    steps: [
      "Remove socks and insoles",
      "Stand with equal weight on both feet",
      "Hold still until length and width are captured",
    ],
  },
  pressure: {
    title: "Pressure scanner",
    backHref: "/wellness",
    body: "Stand on the pressure plate. The mock captures plantar load and arch underload for orthotic and insole matching.",
    steps: [
      "Remove shoes and orthotics",
      "Stand with equal weight on both feet",
      "Hold still for the pressure pass",
    ],
  },
  body: {
    title: "Body scanner",
    backHref: "/apparel",
    body: "Stand in the frame in a base layer. The scan estimates chest, waist, inseam, and sleeve for apparel and uniform sizing.",
    steps: [
      "Wear a fitted shirt",
      "Stand with arms slightly out",
      "Hold the pose until the ring completes",
    ],
  },
}

const RETURN_PATHS = new Set([
  "/eyewear",
  "/footwear",
  "/apparel",
  "/uniforms",
  "/wellness",
])

function isScanType(value: string): value is ScanType {
  return (
    value === "face" ||
    value === "foot" ||
    value === "body" ||
    value === "pressure"
  )
}

export default async function ScanPage({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>
  searchParams: Promise<{ returnTo?: string }>
}) {
  const { type } = await params
  const { returnTo } = await searchParams
  if (!isScanType(type)) notFound()
  const scan = scans[type]
  const backHref =
    returnTo && RETURN_PATHS.has(returnTo) ? returnTo : scan.backHref

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
          Scanner mock
        </p>
        <h1 className="text-2xl font-medium tracking-tight">{scan.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{scan.body}</p>
      </div>
      <ScanCapture backHref={backHref} steps={scan.steps} />
    </div>
  )
}
