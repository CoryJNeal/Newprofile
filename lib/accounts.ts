import {
  CATEGORY_IDS,
  eligibility,
  employee,
  PROGRAM_NOT_PROVIDED,
  type CategoryId,
  type Eligibility,
  type Employee,
} from "@/lib/mock-data"

export type BenefitMap = Record<CategoryId, boolean>

export type AccountEmployee = {
  name: string
  id: string
  jobTitle: string
  department: string
  roleRequirements: string[]
}

export type AccountProgram = {
  accountNumber: string
  employer: string
  site: string
  locationNumber: string
  employee: AccountEmployee
  benefits: BenefitMap
}

export const ACCOUNT_NUMBER_PATTERN = /^\d{6}$/

export function isAccountNumber(value: string) {
  return ACCOUNT_NUMBER_PATTERN.test(value.trim())
}

export function emptyBenefits(): BenefitMap {
  return {
    eyewear: false,
    footwear: false,
    apparel: false,
    uniforms: false,
    wellness: false,
  }
}

export function defaultRoleRequirements() {
  return [
    "ANSI Z87.1 eye protection",
    "ASTM F2413 composite toe, EH-rated",
    "NFPA 70E FR HRC 2",
    "ANSI 107 Class 2 hi-vis for yard work",
  ]
}

export const seedAccounts: AccountProgram[] = [
  {
    accountNumber: "482910",
    employer: employee.employer,
    site: employee.site,
    locationNumber: employee.locationNumber,
    employee: {
      name: employee.name,
      id: employee.id,
      jobTitle: employee.jobTitle,
      department: employee.department,
      roleRequirements: employee.roleRequirements,
    },
    benefits: {
      eyewear: true,
      footwear: true,
      apparel: true,
      uniforms: true,
      wellness: false,
    },
  },
  {
    accountNumber: "391204",
    employer: "Harborline Logistics",
    site: "Dock 2 — East Gate",
    locationNumber: "00812",
    employee: {
      name: "Maya Chen",
      id: "220184",
      jobTitle: "Yard Associate",
      department: "Warehouse",
      roleRequirements: [
        "ASTM F2413 composite toe, EH-rated",
        "ANSI 107 Class 2 hi-vis for yard work",
      ],
    },
    benefits: {
      eyewear: false,
      footwear: true,
      apparel: false,
      uniforms: false,
      wellness: false,
    },
  },
  {
    accountNumber: "517608",
    employer: "Cedar Ridge Utilities",
    site: "Substation 8",
    locationNumber: "02104",
    employee: {
      name: "Luis Ortega",
      id: "338451",
      jobTitle: "Line Technician",
      department: "Field Operations",
      roleRequirements: [
        "ANSI Z87.1 eye protection",
        "ASTM F2413 composite toe, EH-rated",
      ],
    },
    benefits: {
      eyewear: true,
      footwear: true,
      apparel: false,
      uniforms: false,
      wellness: false,
    },
  },
  {
    accountNumber: "628441",
    employer: "Summit Fabrication",
    site: "Bay 12",
    locationNumber: "03018",
    employee: {
      name: "Priya Shah",
      id: "441902",
      jobTitle: "Fabrication Lead",
      department: "Production",
      roleRequirements: defaultRoleRequirements(),
    },
    benefits: {
      eyewear: true,
      footwear: true,
      apparel: true,
      uniforms: true,
      wellness: true,
    },
  },
]

export function cloneAccount(account: AccountProgram): AccountProgram {
  return {
    ...account,
    employee: {
      ...account.employee,
      roleRequirements: [...account.employee.roleRequirements],
    },
    benefits: { ...account.benefits },
  }
}

export function cloneAccounts(accounts: AccountProgram[]) {
  return accounts.map(cloneAccount)
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback
}

export function normalizeAccount(raw: unknown): AccountProgram | null {
  if (!raw || typeof raw !== "object") return null
  const value = raw as Partial<AccountProgram> & {
    employee?: Partial<AccountEmployee>
    benefits?: Partial<BenefitMap>
  }
  const accountNumber = asString(value.accountNumber).trim()
  if (!isAccountNumber(accountNumber)) return null
  const employeeRaw: Partial<AccountEmployee> = value.employee ?? {}
  const benefits = emptyBenefits()
  for (const id of CATEGORY_IDS) {
    benefits[id] = Boolean(value.benefits?.[id])
  }
  return {
    accountNumber,
    employer: asString(value.employer, "Program account"),
    site: asString(value.site, "Main site"),
    locationNumber: asString(value.locationNumber, "00000"),
    employee: {
      name: asString(employeeRaw.name, "Program employee"),
      id: asString(employeeRaw.id, "000000"),
      jobTitle: asString(employeeRaw.jobTitle, "Employee"),
      department: asString(employeeRaw.department, "Operations"),
      roleRequirements: Array.isArray(employeeRaw.roleRequirements)
        ? employeeRaw.roleRequirements.filter(
            (item): item is string => typeof item === "string"
          )
        : defaultRoleRequirements(),
    },
    benefits,
  }
}

export function profileEmployee(account: AccountProgram): Employee {
  return {
    name: account.employee.name,
    id: account.employee.id,
    jobTitle: account.employee.jobTitle,
    department: account.employee.department,
    site: account.site,
    employer: account.employer,
    customerNumber: account.accountNumber,
    locationNumber: account.locationNumber,
    roleRequirements: account.employee.roleRequirements,
  }
}

export function eligibilityForAccount(
  account: AccountProgram
): Record<CategoryId, Eligibility> {
  const result = {} as Record<CategoryId, Eligibility>
  for (const id of CATEGORY_IDS) {
    const template = eligibility[id]
    if (account.benefits[id]) {
      result[id] = { ...template, inProgram: true, eligible: true }
    } else {
      result[id] = {
        ...template,
        inProgram: false,
        eligible: false,
        subsidyAmount: 0,
        subsidyLabel: PROGRAM_NOT_PROVIDED,
      }
    }
  }
  return result
}

export function enabledBenefitLabels(account: AccountProgram) {
  return CATEGORY_IDS.filter((id) => account.benefits[id]).map((id) => {
    if (id === "eyewear") return "Eyewear"
    if (id === "footwear") return "Footwear"
    if (id === "apparel") return "Apparel"
    if (id === "uniforms") return "Uniforms"
    return "Wellness"
  })
}

export function findAccount(
  accounts: AccountProgram[],
  accountNumber: string
) {
  return (
    accounts.find((account) => account.accountNumber === accountNumber.trim()) ??
    null
  )
}
