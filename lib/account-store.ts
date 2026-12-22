import {
  cloneAccounts,
  findAccount,
  normalizeAccount,
  seedAccounts,
  type AccountProgram,
} from "@/lib/accounts"

export const ACCOUNTS_KEY = "ppe-program-accounts"

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function subscribeAccounts(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function seedSnapshot() {
  return JSON.stringify(seedAccounts)
}

export function getAccountsSnapshot() {
  if (typeof window === "undefined") return seedSnapshot()
  const raw = window.localStorage.getItem(ACCOUNTS_KEY)
  if (raw) return raw
  const seeded = seedSnapshot()
  window.localStorage.setItem(ACCOUNTS_KEY, seeded)
  return seeded
}

export function parseAccounts(raw: string): AccountProgram[] {
  if (!raw) return cloneAccounts(seedAccounts)
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return cloneAccounts(seedAccounts)
    const accounts = parsed
      .map((item) => normalizeAccount(item))
      .filter((item): item is AccountProgram => item != null)
    return accounts.length > 0 ? accounts : cloneAccounts(seedAccounts)
  } catch {
    return cloneAccounts(seedAccounts)
  }
}

function writeAccounts(accounts: AccountProgram[]) {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  emit()
}

export function persistSaveAccount(account: AccountProgram) {
  const current = parseAccounts(getAccountsSnapshot())
  const next = cloneAccounts(current)
  const index = next.findIndex(
    (item) => item.accountNumber === account.accountNumber
  )
  if (index >= 0) next[index] = account
  else next.push(account)
  next.sort((a, b) => a.accountNumber.localeCompare(b.accountNumber))
  writeAccounts(next)
}

export function persistCreateAccount(account: AccountProgram) {
  const current = parseAccounts(getAccountsSnapshot())
  if (findAccount(current, account.accountNumber)) {
    throw new Error("That account # is already in use.")
  }
  persistSaveAccount(account)
}

export function persistResetAccounts() {
  writeAccounts(cloneAccounts(seedAccounts))
}
