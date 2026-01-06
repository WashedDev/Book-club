"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { User } from "@supabase/supabase-js"

export default function AdminHeader({ user }: { user: User }) {
  const supabase = createClient()
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="border-b border-amber-600/30 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/admin/dashboard" className="text-2xl font-bold text-amber-400">
          Admin Panel
        </Link>

        <div className="flex items-center gap-6">
          <span className="text-gray-400">{user.email}</span>
          <Button onClick={handleLogout} className="bg-amber-600 hover:bg-amber-700 text-black font-semibold">
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
