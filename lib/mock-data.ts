export const DEMO_USER = "Jordan Hale"
export const DEMO_ID = "104829"

export type CategoryId =
  | "eyewear"
  | "footwear"
  | "apparel"
  | "uniforms"
  | "wellness"

export const CATEGORY_IDS: CategoryId[] = [
  "eyewear",
  "footwear",
  "apparel",
  "uniforms",
  "wellness",
]

export function isCategoryId(value: string): value is CategoryId {
  return (CATEGORY_IDS as string[]).includes(value)
}

export type ScanType = "face" | "foot" | "body" | "pressure"
export type OrderStatus = "delivered" | "in_transit" | "processing"

export type Employee = {
  name: string
  id: string
  jobTitle: string
  department: string
  site: string
  employer: string
  customerNumber: string
  locationNumber: string
  roleRequirements: string[]
}

export type AllotmentLine = {
  label: string
  allowed: number
  remaining: number
}

export type Eligibility = {
  inProgram: boolean
  eligible: boolean
  kind: "subsidy" | "allotment"
  subsidyAmount: number
  subsidyLabel: string
  nextEligibleDate: string
  remaining?: string
  allotment?: AllotmentLine[]
}

export const PROGRAM_NOT_PROVIDED = "Your program does not provide this benefit."

export type OrderItem = {
  name: string
  styleNumber: string
  size: string
  qty: number
  price: number
}

export type CartLine = {
  key: string
  name: string
  styleNumber: string
  size: string
  qty: number
  price: number
}

export type Order = {
  id: string
  category: CategoryId
  placedOn: string
  status: OrderStatus
  items: OrderItem[]
}

export type Department = "mens" | "womens"
export type ApparelType =
  | "Shirts"
  | "Pants"
  | "Jackets"
  | "Vests"
  | "Outerwear"
export type EyewearStyle = "Safety glasses" | "Goggles"

export type Product = {
  id: string
  category: CategoryId
  name: string
  styleNumber: string
  price: number
  requirements: string[]
  recommended?: boolean
  notes?: string
  brand?: string
  departments?: Department[]
  apparelType?: ApparelType
  eyewearStyle?: EyewearStyle
  allotmentLine?: "FR shirts" | "FR pants" | "FR jacket"
  shopOnly?: boolean
}

export type UniformStyle = {
  name: string
  styleNumber: string
  pidCode: string
  printJobSizes: string[]
  decoration: string
}

export const employee: Employee = {
  name: DEMO_USER,
  id: DEMO_ID,
  jobTitle: "Field Technician",
  department: "Operations",
  site: "Plant 4 — West Yard",
  employer: "Northline Energy",
  customerNumber: "482910",
  locationNumber: "01427",
  roleRequirements: [
    "ANSI Z87.1 eye protection",
    "ASTM F2413 composite toe, EH-rated",
    "NFPA 70E FR HRC 2",
    "ANSI 107 Class 2 hi-vis for yard work",
  ],
}

export const categories: {
  id: CategoryId
  label: string
  shortLabel: string
  catalogHref: string
  moduleHref: string
  recommendedHref: string
  scanResultsHref: string
  scanHref: string
  scanType: ScanType
  scanComplete: boolean
  description: string
}[] = [
  {
    id: "eyewear",
    label: "Eyewear",
    shortLabel: "Eyewear",
    catalogHref: "/catalog/eyewear",
    moduleHref: "/eyewear",
    recommendedHref: "/catalog/eyewear?view=recommended",
    scanResultsHref: "/scan-results/eyewear",
    scanHref: "/scan/face",
    scanType: "face",
    scanComplete: true,
    description: "Safety frames and Rx inserts assigned to your role.",
  },
  {
    id: "footwear",
    label: "Footwear",
    shortLabel: "Footwear",
    catalogHref: "/catalog/footwear",
    moduleHref: "/footwear",
    recommendedHref: "/catalog/footwear?view=recommended",
    scanResultsHref: "/scan-results/footwear",
    scanHref: "/scan/foot",
    scanType: "foot",
    scanComplete: true,
    description: "Safety boots matched to your foot scan, last, and site hazards.",
  },
  {
    id: "apparel",
    label: "Apparel",
    shortLabel: "Apparel",
    catalogHref: "/catalog/apparel",
    moduleHref: "/apparel",
    recommendedHref: "/catalog/apparel?view=recommended",
    scanResultsHref: "/scan-results/apparel",
    scanHref: "/scan/body?returnTo=/apparel",
    scanType: "body",
    scanComplete: true,
    description: "FR and hi-vis workwear sized from your body scan.",
  },
  {
    id: "uniforms",
    label: "Uniforms",
    shortLabel: "Uniforms",
    catalogHref: "/catalog/uniforms",
    moduleHref: "/uniforms",
    recommendedHref: "/catalog/uniforms?view=recommended",
    scanResultsHref: "/scan-results/uniforms",
    scanHref: "/scan/body?returnTo=/uniforms",
    scanType: "body",
    scanComplete: true,
    description: "Approved program styles sized from your body scan.",
  },
  {
    id: "wellness",
    label: "Wellness",
    shortLabel: "Wellness",
    catalogHref: "/catalog/wellness",
    moduleHref: "/wellness",
    recommendedHref: "/catalog/wellness?view=recommended",
    scanResultsHref: "/scan-results/wellness",
    scanHref: "/scan/pressure?returnTo=/wellness",
    scanType: "pressure",
    scanComplete: true,
    description: "Orthotics and insoles matched to your pressure scan.",
  },
]

export const eligibility: Record<CategoryId, Eligibility> = {
  eyewear: {
    inProgram: true,
    eligible: true,
    kind: "subsidy",
    subsidyAmount: 150,
    subsidyLabel: "$150 subsidy remaining",
    nextEligibleDate: "March 12, 2027",
  },
  footwear: {
    inProgram: true,
    eligible: true,
    kind: "subsidy",
    subsidyAmount: 175,
    subsidyLabel: "$175 subsidy remaining",
    nextEligibleDate: "January 8, 2027",
  },
  apparel: {
    inProgram: true,
    eligible: true,
    kind: "allotment",
    subsidyAmount: 0,
    subsidyLabel: "2 FR pants, 1 FR jacket, 3 FR shirts",
    nextEligibleDate: "December 15, 2027",
    remaining: "2 FR pants · 1 FR jacket · 3 FR shirts remaining",
    allotment: [
      { label: "FR pants", allowed: 2, remaining: 2 },
      { label: "FR jacket", allowed: 1, remaining: 1 },
      { label: "FR shirts", allowed: 3, remaining: 3 },
    ],
  },
  uniforms: {
    inProgram: true,
    eligible: true,
    kind: "allotment",
    subsidyAmount: 0,
    subsidyLabel: "3 pieces remaining",
    nextEligibleDate: "July 1, 2027",
    remaining: "3 of 6 pieces this cycle",
    allotment: [
      { label: "Program pieces", allowed: 6, remaining: 3 },
    ],
  },
  wellness: {
    inProgram: true,
    eligible: true,
    kind: "subsidy",
    subsidyAmount: 125,
    subsidyLabel: "$125 orthotics subsidy remaining",
    nextEligibleDate: "April 4, 2027",
  },
}

export const faceScan = {
  scannedOn: "August 3, 2026",
  pd: "63.5 mm",
  faceWidth: "138 mm",
  templeLength: "145 mm",
  bridge: "18 mm",
  notes: "Fits standard safety frames. Rx insert compatible.",
}

export const footScan = {
  scannedOn: "June 18, 2026",
  left: { length: "278 mm", width: "EE", arch: "Low" },
  right: { length: "276 mm", width: "E", arch: "Low" },
  recommendedLast: "Wide industrial last",
  recommendedSize: "10.5 EE",
}

export const pressureScan = {
  scannedOn: "June 18, 2026",
  left: { arch: "Low" },
  right: { arch: "Low" },
  hotspots:
    "Elevated heel and first-ray pressure on the left (peak 285 kPa). Medial arch is underloaded. Right side is more even, with a moderate heel load of 188 kPa.",
  pressurePeaks: {
    leftHeelKpa: 285,
    leftForefootKpa: 268,
    leftHalluxKpa: 210,
    rightHeelKpa: 188,
    rightForefootKpa: 155,
    unit: "kPa" as const,
  },
}

export const SCAN_LABELS: Record<ScanType, string> = {
  face: "Face scan",
  foot: "Foot scan",
  pressure: "Pressure scan",
  body: "Body scan",
}

export function scanCapturedOn(scanType: ScanType) {
  if (scanType === "face") return faceScan.scannedOn
  if (scanType === "foot") return footScan.scannedOn
  if (scanType === "pressure") return pressureScan.scannedOn
  return bodyScan.scannedOn
}

export const bodyScan = {
  scannedOn: "May 2, 2026",
  chest: "44 in",
  waist: "38 in",
  inseam: "32 in",
  sleeve: "35 in",
  recommendedShirt: "XL regular",
  recommendedPant: "38 x 32",
  notes: "Allow extra ease in FR layers over base knit.",
}

export const eyewearRecommendations = [
  {
    name: "Pyramex Venture 3 Rx",
    styleNumber: "SB1810RX",
    why: "Matches PD and temple length; Z87.1 Rx-capable.",
  },
  {
    name: "Wiley X Gravity",
    styleNumber: "CHGRA01",
    why: "Wider face fit with removable Rx insert.",
  },
  {
    name: "3M SecureFit 400",
    styleNumber: "SF401AF",
    why: "Anti-fog daily pair for yard work.",
  },
]

export const footwearRecommendations = [
  {
    name: "Timberland PRO Boondock 6\"",
    styleNumber: "A1212",
    why: "Wide last, composite toe, EH — matches 10.5 EE scan.",
  },
  {
    name: "KEEN Utility Detroit XT",
    styleNumber: "1022096",
    why: "Soft toe-box volume for the left forefoot hotspot.",
  },
]

export const apparelRecommendations = [
  {
    name: "Workrite FR Cargo Pant",
    styleNumber: "FP14KH",
    why: "38 x 32 from body scan. Counts as 1 of 2 FR pant pairs.",
  },
  {
    name: "Bulwark FR Excel Jacket",
    styleNumber: "JLHR",
    why: "XL regular; CAT 2 shell that fills the FR jacket allotment.",
  },
  {
    name: "Bulwark FR Work Shirt",
    styleNumber: "SLU6",
    why: "XL regular from chest/sleeve scan; counts toward 3 FR shirts.",
  },
]

export const wellnessRecommendations = [
  {
    name: "Superfeet Work Cushion",
    styleNumber: "SF-WORK",
    why: "Low-arch support matched to the left medial underload.",
  },
  {
    name: "PowerStep Pinnacle Work",
    styleNumber: "PS-PINN",
    why: "Firm heel cup for the 285 kPa left-heel peak.",
  },
  {
    name: "Custom Plant 4 Orthotic",
    styleNumber: "OR-SCAN",
    why: "Scan-built pair for 10.5 EE last and wide industrial boots.",
  },
]

export const uniforms: UniformStyle[] = [
  {
    name: "Plant 4 FR Crew Shirt",
    styleNumber: "FR-2140",
    pidCode: "PID-48291",
    printJobSizes: ["4x4"],
    decoration: "Left chest 4x4 Northline mark",
  },
  {
    name: "West Yard Hi-Vis Parka",
    styleNumber: "HV-8801",
    pidCode: "PID-48292",
    printJobSizes: ["4x4", "12x8"],
    decoration: "Left chest 4x4, full back 12x8",
  },
  {
    name: "Northline Polo",
    styleNumber: "UN-1102",
    pidCode: "PID-48290",
    printJobSizes: ["4x4"],
    decoration: "Left chest 4x4 embroidered logo",
  },
  {
    name: "FR Coverall — Plant 4",
    styleNumber: "FR-9010",
    pidCode: "PID-48293",
    printJobSizes: ["4x4", "3x15"],
    decoration: "Chest 4x4, rear name banner 3x15",
  },
]

export const products: Product[] = [
  {
    id: "ew-1",
    category: "eyewear",
    name: "Pyramex Venture 3 Rx",
    styleNumber: "SB1810RX",
    price: 128,
    brand: "Pyramex",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Rx-capable"],
    recommended: true,
  },
  {
    id: "ew-2",
    category: "eyewear",
    name: "Wiley X Gravity",
    styleNumber: "CHGRA01",
    price: 149,
    brand: "Wiley X",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Rx-capable"],
    recommended: true,
  },
  {
    id: "ew-3",
    category: "eyewear",
    name: "3M SecureFit 400",
    styleNumber: "SF401AF",
    price: 42,
    brand: "3M",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Anti-fog"],
    recommended: true,
  },
  {
    id: "ew-4",
    category: "eyewear",
    name: "Uvex Stealth Goggle",
    styleNumber: "S3960C",
    price: 38,
    brand: "Uvex",
    departments: ["mens", "womens"],
    eyewearStyle: "Goggles",
    requirements: ["Z87.1", "Anti-fog"],
  },
  {
    id: "ew-5",
    category: "eyewear",
    name: "Bolle Silium+",
    styleNumber: "PSIESPSI",
    price: 54,
    brand: "Bolle",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Anti-fog"],
  },
  {
    id: "ew-6",
    category: "eyewear",
    name: "Elvex Go-Specs II",
    styleNumber: "SG-31C",
    price: 29,
    brand: "Elvex",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1"],
  },
  {
    id: "ew-7",
    category: "eyewear",
    name: "3M Virtua CCS",
    styleNumber: "11872-00000",
    price: 18,
    brand: "3M",
    departments: ["mens", "womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1"],
  },
  {
    id: "ew-8",
    category: "eyewear",
    name: "Pyramex I-Force",
    styleNumber: "GB4010ST",
    price: 36,
    brand: "Pyramex",
    departments: ["mens", "womens"],
    eyewearStyle: "Goggles",
    requirements: ["Z87.1", "Anti-fog"],
  },
  {
    id: "fw-1",
    category: "footwear",
    name: "Timberland PRO Boondock 6\"",
    styleNumber: "A1212",
    price: 189,
    brand: "Timberland PRO",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    recommended: true,
  },
  {
    id: "fw-2",
    category: "footwear",
    name: "KEEN Utility Detroit XT",
    styleNumber: "1022096",
    price: 175,
    brand: "KEEN Utility",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    recommended: true,
  },
  {
    id: "fw-3",
    category: "footwear",
    name: "Georgia Boot AMP LT",
    styleNumber: "GB00420",
    price: 245,
    brand: "Georgia Boot",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
  },
  {
    id: "fw-4",
    category: "footwear",
    name: "Caterpillar Second Shift",
    styleNumber: "P90815",
    price: 132,
    brand: "Caterpillar",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Steel toe"],
  },
  {
    id: "fw-5",
    category: "footwear",
    name: "Reebok Work Fusion 6\"",
    styleNumber: "RB8750",
    price: 168,
    brand: "Reebok Work",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
  },
  {
    id: "fw-6",
    category: "footwear",
    name: "Carolina Comp Toe 6\"",
    styleNumber: "CA8531",
    price: 154,
    brand: "Carolina",
    departments: ["mens"],
    requirements: ["ASTM F2413", "EH"],
  },
  {
    id: "fw-7",
    category: "footwear",
    name: "Avenger A7126",
    styleNumber: "A7126",
    price: 119,
    brand: "Avenger",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Composite toe"],
  },
  {
    id: "fw-8",
    category: "footwear",
    name: "Thorogood American Heritage",
    styleNumber: "804-4200",
    price: 229,
    brand: "Thorogood",
    departments: ["mens"],
    requirements: ["ASTM F2413", "Steel toe", "EH"],
  },
  {
    id: "ap-1",
    category: "apparel",
    name: "Bulwark FR Work Shirt",
    styleNumber: "SLU6",
    price: 92,
    brand: "Bulwark",
    departments: ["mens"],
    apparelType: "Shirts",
    allotmentLine: "FR shirts",
    requirements: ["FR HRC 2", "NFPA 2112"],
    recommended: true,
  },
  {
    id: "ap-2",
    category: "apparel",
    name: "Workrite FR Cargo Pant",
    styleNumber: "FP14KH",
    price: 108,
    brand: "Workrite",
    departments: ["mens"],
    apparelType: "Pants",
    allotmentLine: "FR pants",
    requirements: ["FR HRC 2", "NFPA 2112"],
    recommended: true,
  },
  {
    id: "ap-3",
    category: "apparel",
    name: "NSA Class 2 Hi-Vis Vest",
    styleNumber: "VNSC2OR",
    price: 36,
    brand: "NSA",
    departments: ["mens"],
    apparelType: "Vests",
    requirements: ["ANSI 107 Class 2"],
    recommended: true,
  },
  {
    id: "ap-4",
    category: "apparel",
    name: "Carhartt FR Duck Coat",
    styleNumber: "101626",
    price: 214,
    brand: "Carhartt",
    departments: ["mens"],
    apparelType: "Outerwear",
    requirements: ["FR HRC 2", "NFPA 2112"],
  },
  {
    id: "ap-9",
    category: "apparel",
    name: "Bulwark FR Excel Jacket",
    styleNumber: "JLHR",
    price: 148,
    brand: "Bulwark",
    departments: ["mens"],
    apparelType: "Jackets",
    allotmentLine: "FR jacket",
    requirements: ["FR HRC 2", "NFPA 2112"],
    recommended: true,
  },
  {
    id: "ap-5",
    category: "apparel",
    name: "Ariat FR Crew Knit",
    styleNumber: "10012250",
    price: 78,
    brand: "Ariat",
    departments: ["mens"],
    apparelType: "Shirts",
    allotmentLine: "FR shirts",
    requirements: ["FR HRC 2"],
  },
  {
    id: "ap-6",
    category: "apparel",
    name: "NASCO ArcLite Rain Jacket",
    styleNumber: "2000J",
    price: 164,
    brand: "NASCO",
    departments: ["mens"],
    apparelType: "Jackets",
    requirements: ["FR HRC 2", "ANSI 107 Class 2"],
  },
  {
    id: "ap-7",
    category: "apparel",
    name: "PIP Class 2 Tee",
    styleNumber: "311-0120",
    price: 22,
    brand: "PIP",
    departments: ["mens"],
    apparelType: "Shirts",
    requirements: ["ANSI 107 Class 2"],
  },
  {
    id: "ap-8",
    category: "apparel",
    name: "OccuNomix Cooling Vest",
    styleNumber: "CV100",
    price: 48,
    brand: "OccuNomix",
    departments: ["mens"],
    apparelType: "Vests",
    requirements: ["Plant 4 heat stress"],
  },
  {
    id: "un-1",
    category: "uniforms",
    name: "Plant 4 FR Crew Shirt",
    styleNumber: "FR-2140",
    price: 74,
    requirements: ["Program style", "PiD PID-48291"],
    notes: "Chest 4x4",
    recommended: true,
  },
  {
    id: "un-2",
    category: "uniforms",
    name: "West Yard Hi-Vis Parka",
    styleNumber: "HV-8801",
    price: 186,
    requirements: ["Program style", "PiD PID-48292"],
    notes: "Chest 4x4 · Back 12x8",
    recommended: true,
  },
  {
    id: "un-3",
    category: "uniforms",
    name: "Northline Polo",
    styleNumber: "UN-1102",
    price: 42,
    requirements: ["Program style", "PiD PID-48290"],
    notes: "Chest 4x4",
  },
  {
    id: "un-4",
    category: "uniforms",
    name: "FR Coverall — Plant 4",
    styleNumber: "FR-9010",
    price: 158,
    requirements: ["Program style", "PiD PID-48293"],
    notes: "Chest 4x4 · Banner 3x15",
  },
  {
    id: "un-5",
    category: "uniforms",
    name: "Shop Coat",
    styleNumber: "UN-3308",
    price: 68,
    requirements: ["Program style", "PiD PID-48294"],
    notes: "Chest 4x4",
  },
  {
    id: "un-6",
    category: "uniforms",
    name: "Knit Watch Cap",
    styleNumber: "UN-0401",
    price: 18,
    requirements: ["Program style", "PiD PID-48295"],
    notes: "Front 4x4",
  },
  {
    id: "wl-1",
    category: "wellness",
    name: "Superfeet Work Cushion",
    styleNumber: "SF-WORK",
    price: 54,
    brand: "Superfeet",
    requirements: ["Orthotic", "Insole", "Arch support"],
    recommended: true,
  },
  {
    id: "wl-2",
    category: "wellness",
    name: "PowerStep Pinnacle Work",
    styleNumber: "PS-PINN",
    price: 62,
    brand: "PowerStep",
    requirements: ["Orthotic", "Insole", "Arch support"],
    recommended: true,
  },
  {
    id: "wl-3",
    category: "wellness",
    name: "Custom Plant 4 Orthotic",
    styleNumber: "OR-SCAN",
    price: 125,
    brand: "Program Lab",
    requirements: ["Orthotic", "Scan-built"],
    recommended: true,
  },
  {
    id: "wl-4",
    category: "wellness",
    name: "Aetrex Lynco Work",
    styleNumber: "L2300",
    price: 48,
    brand: "Aetrex",
    requirements: ["Orthotic", "Insole"],
  },
  {
    id: "wl-5",
    category: "wellness",
    name: "Spenco Polysorb Work",
    styleNumber: "SP-POLY",
    price: 28,
    brand: "Spenco",
    requirements: ["Insole"],
  },
  {
    id: "wl-6",
    category: "wellness",
    name: "Currex WorkPro",
    styleNumber: "CX-WP",
    price: 59,
    brand: "Currex",
    requirements: ["Orthotic", "Arch support"],
  },

  {
    id: "ew-9",
    category: "eyewear",
    name: "Oakley SI Flak 2.0",
    styleNumber: "OO9247",
    price: 186,
    brand: "Oakley",
    departments: ["mens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1"],
    shopOnly: true,
  },
  {
    id: "ew-10",
    category: "eyewear",
    name: "Wiley X Jinx",
    styleNumber: "WXJINX01",
    price: 139,
    brand: "Wiley X",
    departments: ["womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Rx-capable"],
    shopOnly: true,
  },
  {
    id: "ew-11",
    category: "eyewear",
    name: "Pyramex Intruder Small",
    styleNumber: "SB7100S",
    price: 34,
    brand: "Pyramex",
    departments: ["womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1", "Anti-fog"],
    shopOnly: true,
  },
  {
    id: "ew-12",
    category: "eyewear",
    name: "Smith Optics Shift Mag",
    styleNumber: "MAG-W",
    price: 172,
    brand: "Smith Optics",
    departments: ["womens"],
    eyewearStyle: "Safety glasses",
    requirements: ["Z87.1"],
    shopOnly: true,
  },
  {
    id: "fw-w1",
    category: "footwear",
    name: "Timberland PRO Women's Powertrain 6\"",
    styleNumber: "TB0A2N3Q",
    price: 169,
    brand: "Timberland PRO",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    shopOnly: true,
  },
  {
    id: "fw-w2",
    category: "footwear",
    name: "KEEN Utility Women's Sparta XT",
    styleNumber: "1024226",
    price: 160,
    brand: "KEEN Utility",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    shopOnly: true,
  },
  {
    id: "fw-w3",
    category: "footwear",
    name: "Georgia Boot Women's AMP LT",
    styleNumber: "GB00425",
    price: 210,
    brand: "Georgia Boot",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    shopOnly: true,
  },
  {
    id: "fw-w4",
    category: "footwear",
    name: "Caterpillar Women's Second Shift",
    styleNumber: "P91012",
    price: 128,
    brand: "Caterpillar",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Steel toe"],
    shopOnly: true,
  },
  {
    id: "fw-w5",
    category: "footwear",
    name: "Reebok Work Women's Fusion 6\"",
    styleNumber: "RB8751",
    price: 158,
    brand: "Reebok Work",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    shopOnly: true,
  },
  {
    id: "fw-w6",
    category: "footwear",
    name: "Carolina Women's Comp Toe 6\"",
    styleNumber: "CA8535",
    price: 149,
    brand: "Carolina",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe", "EH"],
    shopOnly: true,
  },
  {
    id: "fw-w7",
    category: "footwear",
    name: "Avenger Women's Framer",
    styleNumber: "A7127",
    price: 109,
    brand: "Avenger",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Composite toe"],
    shopOnly: true,
  },
  {
    id: "fw-w8",
    category: "footwear",
    name: "Thorogood Women's American Heritage",
    styleNumber: "804-4375",
    price: 219,
    brand: "Thorogood",
    departments: ["womens"],
    requirements: ["ASTM F2413", "Steel toe", "EH"],
    shopOnly: true,
  },
  {
    id: "ap-w1",
    category: "apparel",
    name: "Bulwark Women's FR Work Shirt",
    styleNumber: "SLU6W",
    price: 88,
    brand: "Bulwark",
    departments: ["womens"],
    apparelType: "Shirts",
    allotmentLine: "FR shirts",
    requirements: ["FR HRC 2", "NFPA 2112"],
    shopOnly: true,
  },
  {
    id: "ap-w2",
    category: "apparel",
    name: "Workrite Women's FR Cargo Pant",
    styleNumber: "FP14KHW",
    price: 104,
    brand: "Workrite",
    departments: ["womens"],
    apparelType: "Pants",
    allotmentLine: "FR pants",
    requirements: ["FR HRC 2", "NFPA 2112"],
    shopOnly: true,
  },
  {
    id: "ap-w3",
    category: "apparel",
    name: "Bulwark Women's FR Excel Jacket",
    styleNumber: "JLHRW",
    price: 142,
    brand: "Bulwark",
    departments: ["womens"],
    apparelType: "Jackets",
    allotmentLine: "FR jacket",
    requirements: ["FR HRC 2", "NFPA 2112"],
    shopOnly: true,
  },
  {
    id: "ap-w4",
    category: "apparel",
    name: "Ariat Women's FR Crew Knit",
    styleNumber: "10012251",
    price: 76,
    brand: "Ariat",
    departments: ["womens"],
    apparelType: "Shirts",
    allotmentLine: "FR shirts",
    requirements: ["FR HRC 2"],
    shopOnly: true,
  },
  {
    id: "ap-w5",
    category: "apparel",
    name: "Carhartt Women's FR Duck Coat",
    styleNumber: "101627",
    price: 208,
    brand: "Carhartt",
    departments: ["womens"],
    apparelType: "Outerwear",
    requirements: ["FR HRC 2", "NFPA 2112"],
    shopOnly: true,
  },
  {
    id: "ap-w6",
    category: "apparel",
    name: "NSA Women's Class 2 Hi-Vis Vest",
    styleNumber: "VNSC2ORW",
    price: 36,
    brand: "NSA",
    departments: ["womens"],
    apparelType: "Vests",
    requirements: ["ANSI 107 Class 2"],
    shopOnly: true,
  },
  {
    id: "ap-w7",
    category: "apparel",
    name: "NASCO Women's ArcLite Rain Jacket",
    styleNumber: "2000JW",
    price: 158,
    brand: "NASCO",
    departments: ["womens"],
    apparelType: "Jackets",
    requirements: ["FR HRC 2", "ANSI 107 Class 2"],
    shopOnly: true,
  },
  {
    id: "ap-w8",
    category: "apparel",
    name: "PIP Women's Class 2 Tee",
    styleNumber: "311-0121",
    price: 22,
    brand: "PIP",
    departments: ["womens"],
    apparelType: "Shirts",
    requirements: ["ANSI 107 Class 2"],
    shopOnly: true,
  },
]

export const orders: Order[] = [
  {
    id: "ORD-88421",
    category: "eyewear",
    placedOn: "August 11, 2026",
    status: "delivered",
    items: [
      {
        name: "Pyramex Venture 3 Rx",
        styleNumber: "SB1810RX",
        size: "Rx insert",
        qty: 1,
        price: 128,
      },
    ],
  },
  {
    id: "ORD-79104",
    category: "eyewear",
    placedOn: "March 4, 2025",
    status: "delivered",
    items: [
      {
        name: "3M SecureFit 400",
        styleNumber: "SF401AF",
        size: "Clear",
        qty: 2,
        price: 42,
      },
    ],
  },
  {
    id: "ORD-76033",
    category: "eyewear",
    placedOn: "September 18, 2024",
    status: "delivered",
    items: [
      {
        name: "Uvex Stealth Goggle",
        styleNumber: "S3960C",
        size: "One size",
        qty: 1,
        price: 38,
      },
    ],
  },
  {
    id: "ORD-85102",
    category: "footwear",
    placedOn: "June 22, 2026",
    status: "delivered",
    items: [
      {
        name: "Timberland PRO Boondock 6\"",
        styleNumber: "A1212",
        size: "10.5 EE",
        qty: 1,
        price: 189,
      },
    ],
  },
  {
    id: "ORD-70218",
    category: "footwear",
    placedOn: "January 9, 2025",
    status: "delivered",
    items: [
      {
        name: "KEEN Utility Detroit XT",
        styleNumber: "1022096",
        size: "10.5 W",
        qty: 1,
        price: 175,
      },
    ],
  },
  {
    id: "ORD-64091",
    category: "footwear",
    placedOn: "July 2, 2024",
    status: "delivered",
    items: [
      {
        name: "Carolina Comp Toe 6\"",
        styleNumber: "CA8531",
        size: "11 D",
        qty: 1,
        price: 154,
      },
    ],
  },
  {
    id: "ORD-82155",
    category: "apparel",
    placedOn: "December 16, 2025",
    status: "delivered",
    items: [
      {
        name: "Bulwark FR Work Shirt",
        styleNumber: "SLU6",
        size: "XL",
        qty: 2,
        price: 92,
      },
      {
        name: "Workrite FR Cargo Pant",
        styleNumber: "FP14KH",
        size: "38x32",
        qty: 2,
        price: 108,
      },
    ],
  },
  {
    id: "ORD-71940",
    category: "apparel",
    placedOn: "June 3, 2025",
    status: "delivered",
    items: [
      {
        name: "NSA Class 2 Hi-Vis Vest",
        styleNumber: "VNSC2OR",
        size: "L/XL",
        qty: 1,
        price: 36,
      },
    ],
  },
  {
    id: "ORD-61207",
    category: "apparel",
    placedOn: "December 20, 2024",
    status: "delivered",
    items: [
      {
        name: "Carhartt FR Duck Coat",
        styleNumber: "101626",
        size: "XL",
        qty: 1,
        price: 214,
      },
    ],
  },
  {
    id: "ORD-87002",
    category: "uniforms",
    placedOn: "September 2, 2026",
    status: "in_transit",
    items: [
      {
        name: "West Yard Hi-Vis Parka",
        styleNumber: "HV-8801",
        size: "XL",
        qty: 1,
        price: 186,
      },
    ],
  },
  {
    id: "ORD-80144",
    category: "uniforms",
    placedOn: "April 14, 2026",
    status: "delivered",
    items: [
      {
        name: "Plant 4 FR Crew Shirt",
        styleNumber: "FR-2140",
        size: "XL",
        qty: 3,
        price: 74,
      },
    ],
  },
  {
    id: "ORD-73301",
    category: "uniforms",
    placedOn: "November 11, 2025",
    status: "delivered",
    items: [
      {
        name: "Northline Polo",
        styleNumber: "UN-1102",
        size: "XL",
        qty: 2,
        price: 42,
      },
    ],
  },
  {
    id: "ORD-86210",
    category: "wellness",
    placedOn: "June 24, 2026",
    status: "delivered",
    items: [
      {
        name: "Superfeet Work Cushion",
        styleNumber: "SF-WORK",
        size: "10.5",
        qty: 1,
        price: 54,
      },
    ],
  },
]

export const catalogFilters: Record<CategoryId, string[]> = {
  eyewear: ["Z87.1", "Rx-capable", "Anti-fog"],
  footwear: ["ASTM F2413", "EH", "Composite toe", "Steel toe"],
  apparel: ["FR HRC 2", "ANSI 107 Class 2", "NFPA 2112"],
  uniforms: ["Program style", "PiD PID-48291", "PiD PID-48292"],
  wellness: ["Orthotic", "Insole", "Arch support", "Scan-built"],
}

export function getCategory(id: string) {
  return categories.find((c) => c.id === id)
}

export function productsFor(id: CategoryId) {
  return products.filter((product) => {
    if (product.category !== id) return false
    if (product.shopOnly) return false
    if (product.departments && !product.departments.includes("mens")) return false
    return true
  })
}

export function ordersFor(id: CategoryId) {
  return orders.filter((o) => o.category === id)
}

export function lastOrderFor(id: CategoryId) {
  return ordersFor(id)[0]
}

export function recommendedProductsFor(id: CategoryId) {
  return productsFor(id).filter((p) => p.recommended)
}

export function cartLinesFromOrder(order: Order): CartLine[] {
  return order.items.map((item) => ({
    key: `${order.id}-${item.styleNumber}-${item.size}`,
    name: item.name,
    styleNumber: item.styleNumber,
    size: item.size,
    qty: item.qty,
    price: item.price,
  }))
}

export function standingLine(info: Eligibility) {
  if (!info.inProgram) return PROGRAM_NOT_PROVIDED
  if (info.kind === "allotment" && info.allotment) {
    return info.allotment
      .map((line) => `${line.remaining} ${line.label}`)
      .join(", ")
  }
  return info.subsidyLabel
}

export function orderTotal(order: Order) {
  return order.items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

export function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

export function isDemoEmployee(user: string, id: string) {
  return (
    user.trim().toLowerCase() === DEMO_USER.toLowerCase() &&
    id.trim() === DEMO_ID
  )
}
