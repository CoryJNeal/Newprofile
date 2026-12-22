"use client"

import * as React from "react"
import { type CartLine } from "@/lib/mock-data"
import {
  eligibilityForAccount,
  findAccount,
  profileEmployee,
  type AccountProgram,
} from "@/lib/accounts"
import {
  getAccountsSnapshot,
  persistCreateAccount,
  persistResetAccounts,
  persistSaveAccount,
  parseAccounts,
  subscribeAccounts,
} from "@/lib/account-store"
import {
  getCartSnapshot,
  getSessionSnapshot,
  parseSession,
  persistCartIncrement,
  persistCartLines,
  persistClearCart,
  persistSession,
  persistSignOut,
  subscribeSession,
} from "@/lib/session-store"
import { cartCountFromLines, parseCartLines } from "@/lib/session"
import type { Eligibility, Employee, CategoryId } from "@/lib/mock-data"

type SessionContextValue = {
  session: ReturnType<typeof parseSession>
  cartCount: number
  cartLines: CartLine[]
  accounts: AccountProgram[]
  account: AccountProgram | null
  employee: Employee | null
  eligibility: Record<CategoryId, Eligibility> | null
  signIn: (record: { accountNumber: string }) => void
  signOut: () => void
  addToCart: () => void
  addLines: (lines: CartLine[]) => void
  clearCart: () => void
  saveAccount: (account: AccountProgram) => void
  createAccount: (account: AccountProgram) => void
  resetAccounts: () => void
}

const SessionContext = React.createContext<SessionContextValue | null>(null)

function subscribeProgram(listener: () => void) {
  const unsubscribeSession = subscribeSession(listener)
  const unsubscribeAccounts = subscribeAccounts(listener)
  return () => {
    unsubscribeSession()
    unsubscribeAccounts()
  }
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const raw = React.useSyncExternalStore(
    subscribeProgram,
    getSessionSnapshot,
    () => ""
  )
  const cartRaw = React.useSyncExternalStore(
    subscribeProgram,
    getCartSnapshot,
    () => "[]"
  )
  const accountsRaw = React.useSyncExternalStore(
    subscribeProgram,
    getAccountsSnapshot,
    () => ""
  )
  const session = parseSession(raw)
  const cartLines = parseCartLines(cartRaw)
  const cartCount = cartCountFromLines(cartLines)
  const accounts = parseAccounts(accountsRaw)
  const account = session
    ? findAccount(accounts, session.accountNumber)
    : null
  const employee = account ? profileEmployee(account) : null
  const eligibility = account ? eligibilityForAccount(account) : null

  const value = React.useMemo<SessionContextValue>(
    () => ({
      session,
      cartCount,
      cartLines,
      accounts,
      account,
      employee,
      eligibility,
      signIn: persistSession,
      signOut: persistSignOut,
      addToCart: persistCartIncrement,
      addLines: persistCartLines,
      clearCart: persistClearCart,
      saveAccount: persistSaveAccount,
      createAccount: persistCreateAccount,
      resetAccounts: persistResetAccounts,
    }),
    [session, cartCount, cartLines, accounts, account, employee, eligibility]
  )

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  )
}

export function useSession() {
  const ctx = React.useContext(SessionContext)
  if (!ctx) {
    throw new Error("useSession must be used within SessionProvider")
  }
  return ctx
}

export function useProgram() {
  const ctx = useSession()
  if (!ctx.account || !ctx.employee || !ctx.eligibility) {
    throw new Error("No signed-in program account")
  }
  return {
    account: ctx.account,
    employee: ctx.employee,
    eligibility: ctx.eligibility,
  }
}
