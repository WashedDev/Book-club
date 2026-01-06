import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import BookUploadForm from "@/components/admin/book-upload-form"
import BookManagementTable from "@/components/admin/book-management-table"
import AdminHeader from "@/components/admin/admin-header"

export default async function AdminDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect("/admin/auth/login")
  }

  // Check if user is admin
  const { data: adminUser } = await supabase.from("admin_users").select("is_admin").eq("id", user.id).single()

  if (!adminUser?.is_admin) {
    redirect("/admin/auth/login")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <AdminHeader user={user} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-amber-400 mb-12">Book Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-1">
            <BookUploadForm />
          </div>

          {/* Books Table */}
          <div className="lg:col-span-2">
            <BookManagementTable />
          </div>
        </div>
      </div>
    </div>
  )
}
