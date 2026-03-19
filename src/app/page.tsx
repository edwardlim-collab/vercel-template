import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { SignInButton } from "@/components/auth/sign-in-button"

export default async function Home() {
  const session = await auth()
  if (session) redirect("/dashboard")

  return (
    <main className="flex min-h-screen items-center justify-center bg-app-grid">
      <div className="bg-app-glow fixed inset-0 pointer-events-none" />
      <div className="relative w-full max-w-sm mx-auto">
        <div className="border border-border/60 bg-white p-8">
          <h1 className="text-lg font-bold mb-1">App Name</h1>
          <p className="text-sm text-muted-foreground mb-6">Sign in to continue</p>
          <SignInButton />
        </div>
      </div>
    </main>
  )
}
