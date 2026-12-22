import { Glasses } from "lucide-react"
import Link from "next/link"
import { ProgramDesigner } from "@/components/program-designer"

export default function DesignerPage() {
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/designer" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Glasses className="size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                PPE Program
              </span>
              <span className="text-sm font-medium">Program designer</span>
            </span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Account sign-in
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <ProgramDesigner />
      </main>
    </div>
  )
}
