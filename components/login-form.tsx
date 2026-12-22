"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"
import { useSession } from "@/components/session-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { enabledBenefitLabels, findAccount, isAccountNumber } from "@/lib/accounts"

export function LoginForm() {
  const router = useRouter()
  const { session, account, accounts, signIn } = useSession()
  const [accountNumber, setAccountNumber] = React.useState("")
  const [accountError, setAccountError] = React.useState("")
  const [formError, setFormError] = React.useState("")

  React.useEffect(() => {
    if (session && account) {
      router.replace("/home")
    }
  }, [session, account, router])

  function fillDemo(nextAccount: string) {
    setAccountNumber(nextAccount)
    setAccountError("")
    setFormError("")
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = accountNumber.trim()
    const nextAccountError = trimmed
      ? isAccountNumber(trimmed)
        ? ""
        : "Enter a 6-digit account #."
      : "Enter your account #."
    setAccountError(nextAccountError)
    setFormError("")
    if (nextAccountError) return

    const account = findAccount(accounts, trimmed)
    if (!account) {
      setFormError("Account not found. Check the 6-digit account #.")
      return
    }

    signIn({ accountNumber: account.accountNumber })
    router.push("/home")
  }

  if (session && account) {
    return (
      <div className="text-sm text-muted-foreground">Opening program…</div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="account-number">Account #</Label>
        <Input
          id="account-number"
          name="account-number"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          value={accountNumber}
          onChange={(e) => {
            setAccountNumber(e.target.value.replace(/\D/g, "").slice(0, 6))
            setAccountError("")
            setFormError("")
          }}
          aria-invalid={Boolean(accountError)}
          placeholder="6-digit account #"
        />
        {accountError ? (
          <p className="text-xs text-destructive">{accountError}</p>
        ) : null}
      </div>
      {formError ? (
        <p className="text-sm text-destructive">{formError}</p>
      ) : null}
      <Button type="submit" className="w-full" size="lg">
        Sign in to your program
      </Button>
      <div className="rounded-lg border bg-muted/40 px-3 py-3 text-sm">
        <p className="font-medium text-foreground">Demo accounts</p>
        <p className="mt-1 text-muted-foreground">
          Each account opens an employee profile for that program setup.
        </p>
        <ul className="mt-3 space-y-2">
          {accounts.map((account) => (
            <li
              key={account.accountNumber}
              className="flex flex-wrap items-center justify-between gap-2"
            >
              <div>
                <p className="font-medium text-foreground">
                  {account.accountNumber}
                  <span className="ml-2 font-normal text-muted-foreground">
                    {account.employer}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {account.employee.name} ·{" "}
                  {enabledBenefitLabels(account).join(", ") || "No benefits on"}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fillDemo(account.accountNumber)}
              >
                Use account
              </Button>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-center text-sm">
        <Link href="/designer" className="font-medium text-primary underline-offset-4 hover:underline">
          Open program designer
        </Link>
      </p>
    </form>
  )
}
