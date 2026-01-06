import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import BookDownloadButtons from "@/components/book-download-buttons"
import Link from "next/link"

interface Book {
  id: string
  title: string
  author: string
  description: string
  category: string
  cover_url: string
  created_at: string
}

interface BookFile {
  id: string
  format: string
  file_size: number
}

export async function generateStaticParams() {
  const supabase = await createClient()

  const { data: books } = await supabase.from("books").select("id")

  return (books || []).map((book) => ({
    id: book.id,
  }))
}

export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  console.log("[v0] Fetching book with ID:", params.id)

  const { data: book, error } = (await supabase.from("books").select("*").eq("id", params.id).single()) as {
    data: Book | null
    error: any
  }

  console.log("[v0] Book query result:", { book, error })

  if (!book || error) {
    console.log("[v0] Book not found, returning 404")
    notFound()
  }

  const { data: files } = (await supabase.from("book_files").select("*").eq("book_id", book.id)) as {
    data: BookFile[] | null
  }

  const availableFormats = files?.map((f) => f.format) || []

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link href="/" className="text-amber-400 hover:text-amber-300 transition-colors">
          ← Back to Books
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Cover Image */}
          <div className="md:col-span-1">
            <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-amber-600 to-amber-900">
              {book.cover_url ? (
                <img
                  src={book.cover_url || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6">
                  <p className="text-amber-200 text-center text-sm">{book.title}</p>
                </div>
              )}
            </div>
          </div>

          {/* Book Details */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <p className="text-amber-400 text-sm uppercase tracking-widest">{book.category}</p>
              <h1 className="text-4xl font-bold text-white mt-2">{book.title}</h1>
              <p className="text-xl text-gray-400 mt-2">by {book.author}</p>
            </div>

            {book.description && (
              <div>
                <h2 className="text-amber-400 font-semibold mb-3">Description</h2>
                <p className="text-gray-300 leading-relaxed">{book.description}</p>
              </div>
            )}

            <div>
              <h2 className="text-amber-400 font-semibold mb-4">Download</h2>
              {availableFormats.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-gray-400 text-sm mb-4">Available formats:</p>
                  <BookDownloadButtons bookId={book.id} formats={availableFormats} />
                </div>
              ) : (
                <p className="text-gray-400">No downloads available yet.</p>
              )}
            </div>

            <div className="pt-6 border-t border-amber-600/30">
              <p className="text-gray-500 text-sm">Added on {new Date(book.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
