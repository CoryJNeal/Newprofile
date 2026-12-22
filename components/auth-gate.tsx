"use client"

import { useRouter } from "next/navigation"
import * as React from "react"
import { useSession } from "@/components/session-provider"

function useIsClient() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { session, account, signOut } = useSession()
  const router = useRouter()
  const isClient = useIsClient()

  React.useEffect(() => {
    if (!isClient) return
    if (session && !account) {
      signOut()
    }
    if (!session || !account) {
      router.replace("/")
    }
  }, [isClient, session, account, signOut, router])

  if (!isClient || !session || !account) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
        Loading program…
      </div>
    )
  }

  return <>{children}</>
}
