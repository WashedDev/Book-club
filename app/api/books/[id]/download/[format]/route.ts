import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: { id: string; format: string } }) {
  const supabase = await createClient()

  try {
    // Get the book file reference
    const { data: bookFile, error: fileError } = await supabase
      .from("book_files")
      .select("*")
      .eq("book_id", params.id)
      .eq("format", params.format)
      .single()

    if (fileError || !bookFile) {
      return NextResponse.json({ error: "File not found" }, { status: 404 })
    }

    const { data: signedUrlData, error: signError } = await supabase.storage
      .from("books")
      .createSignedUrl(bookFile.file_url.split("/storage/v1/object/public/books/")[1], 3600)

    if (signError || !signedUrlData) {
      return NextResponse.json({ error: "Failed to generate download URL" }, { status: 500 })
    }

    // Redirect to the signed URL for download
    return NextResponse.redirect(signedUrlData.signedUrl)
  } catch (error) {
    console.log("[v0] Download error:", error)
    return NextResponse.json({ error: "Failed to process download" }, { status: 500 })
  }
}
