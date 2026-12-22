"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import { useSession } from "@/components/session-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  cloneAccount,
  defaultRoleRequirements,
  emptyBenefits,
  enabledBenefitLabels,
  findAccount,
  isAccountNumber,
  type AccountProgram,
} from "@/lib/accounts"
import { CATEGORY_IDS, categories, type CategoryId } from "@/lib/mock-data"

function blankAccount(): AccountProgram {
  return {
    accountNumber: "",
    employer: "",
    site: "",
    locationNumber: "",
    employee: {
      name: "",
      id: "",
      jobTitle: "",
      department: "",
      roleRequirements: defaultRoleRequirements(),
    },
    benefits: emptyBenefits(),
  }
}

export function ProgramDesigner() {
  const router = useRouter()
  const { accounts, saveAccount, createAccount, signIn } = useSession()
  const [selected, setSelected] = React.useState(accounts[0]?.accountNumber ?? "")
  const [draft, setDraft] = React.useState<AccountProgram>(
    accounts[0] ? cloneAccount(accounts[0]) : blankAccount()
  )
  const [creating, setCreating] = React.useState(false)
  const [error, setError] = React.useState("")
  const [saved, setSaved] = React.useState("")
  const accountStamp = accounts
    .map((account) => `${account.accountNumber}:${JSON.stringify(account)}`)
    .join("|")
  const draftKey = creating ? "new" : `${selected}:${accountStamp}`
  const [loadedKey, setLoadedKey] = React.useState(draftKey)

  if (!creating && loadedKey !== draftKey) {
    const current = findAccount(accounts, selected) ?? accounts[0]
    setLoadedKey(draftKey)
    if (current) {
      setSelected(current.accountNumber)
      setDraft(cloneAccount(current))
    }
  }

  function selectAccount(accountNumber: string) {
    const account = findAccount(accounts, accountNumber)
    if (!account) return
    setCreating(false)
    setSelected(account.accountNumber)
    setDraft(cloneAccount(account))
    setError("")
    setSaved("")
  }

  function startCreate() {
    setCreating(true)
    setSelected("")
    setDraft(blankAccount())
    setError("")
    setSaved("")
  }

  function updateBenefit(id: CategoryId, checked: boolean) {
    setDraft((current) => ({
      ...current,
      benefits: { ...current.benefits, [id]: checked },
    }))
    setSaved("")
  }

  function persistDraft() {
    const accountNumber = draft.accountNumber.trim()
    if (!isAccountNumber(accountNumber)) {
      setError("Account # must be 6 digits.")
      return null
    }
    if (!draft.employer.trim() || !draft.employee.name.trim()) {
      setError("Enter an employer and employee name.")
      return null
    }
    const next: AccountProgram = {
      ...draft,
      accountNumber,
      employer: draft.employer.trim(),
      site: draft.site.trim() || "Main site",
      locationNumber: draft.locationNumber.trim() || "00000",
      employee: {
        ...draft.employee,
        name: draft.employee.name.trim(),
        id: draft.employee.id.trim() || "000000",
        jobTitle: draft.employee.jobTitle.trim() || "Employee",
        department: draft.employee.department.trim() || "Operations",
      },
    }
    try {
      if (creating) createAccount(next)
      else saveAccount(next)
      setCreating(false)
      setSelected(next.accountNumber)
      setError("")
      setSaved("Program saved. Open the profile to review the employee mockup.")
      return next
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save account.")
      return null
    }
  }

  function onSave(e: React.FormEvent) {
    e.preventDefault()
    persistDraft()
  }

  function viewProfile() {
    const next = persistDraft()
    if (!next) return
    signIn({ accountNumber: next.accountNumber })
    router.push("/home")
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            Program designer
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            Account eligibility setups
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Pick which benefits an account includes, then open the employee
            profile mockup. Benefits that are off still appear on the profile
            with a note that the program does not provide them.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Account sign-in
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <section className="rounded-xl border bg-background p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-medium">Accounts</h2>
            <Button type="button" size="sm" variant="outline" onClick={startCreate}>
              New account
            </Button>
          </div>
          <ul className="mt-3 space-y-2">
            {accounts.map((account) => {
              const active = !creating && account.accountNumber === selected
              return (
                <li key={account.accountNumber}>
                  <button
                    type="button"
                    onClick={() => selectAccount(account.accountNumber)}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${
                      active
                        ? "border-primary bg-muted"
                        : "border-border hover:bg-muted/60"
                    }`}
                  >
                    <p className="font-medium">{account.accountNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {account.employer}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {enabledBenefitLabels(account).join(", ") ||
                        "No benefits on"}
                    </p>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <form onSubmit={onSave} className="space-y-5 rounded-xl border bg-background p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-medium">
              {creating ? "Create account" : `Edit ${draft.accountNumber}`}
            </h2>
            {!creating ? (
              <Badge variant="outline">{draft.employee.name}</Badge>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="designer-account">Account #</Label>
              <Input
                id="designer-account"
                inputMode="numeric"
                maxLength={6}
                value={draft.accountNumber}
                disabled={!creating}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    accountNumber: e.target.value.replace(/\D/g, "").slice(0, 6),
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-employer">Employer</Label>
              <Input
                id="designer-employer"
                value={draft.employer}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    employer: e.target.value,
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-site">Site</Label>
              <Input
                id="designer-site"
                value={draft.site}
                onChange={(e) =>
                  setDraft((current) => ({ ...current, site: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-location">Location #</Label>
              <Input
                id="designer-location"
                value={draft.locationNumber}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    locationNumber: e.target.value,
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-employee">Employee name</Label>
              <Input
                id="designer-employee"
                value={draft.employee.name}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    employee: { ...current.employee, name: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-employee-id">Employee ID</Label>
              <Input
                id="designer-employee-id"
                value={draft.employee.id}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    employee: { ...current.employee, id: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-title">Job title</Label>
              <Input
                id="designer-title"
                value={draft.employee.jobTitle}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    employee: { ...current.employee, jobTitle: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designer-department">Department</Label>
              <Input
                id="designer-department"
                value={draft.employee.department}
                onChange={(e) =>
                  setDraft((current) => ({
                    ...current,
                    employee: {
                      ...current.employee,
                      department: e.target.value,
                    },
                  }))
                }
              />
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium">Program eligibility</legend>
            <p className="text-sm text-muted-foreground">
              Turn on the benefits this account provides. Off benefits stay
              visible on the employee profile as a sales opportunity.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {CATEGORY_IDS.map((id) => {
                const meta = categories.find((category) => category.id === id)
                return (
                  <label
                    key={id}
                    className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={draft.benefits[id]}
                      onChange={(e) => updateBenefit(id, e.target.checked)}
                    />
                    <span>{meta?.label ?? id}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          {saved ? <p className="text-sm text-muted-foreground">{saved}</p> : null}

          <div className="flex flex-wrap gap-2">
            <Button type="submit">Save program</Button>
            <Button type="button" variant="outline" onClick={viewProfile}>
              View profile
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
