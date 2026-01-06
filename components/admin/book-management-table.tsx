"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Book {
  id: string
  title: string
  author: string
  category: string
  created_at: string
}

export default function BookManagementTable() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchBooks = async () => {
      const { data, error } = await supabase.from("books").select("*").order("created_at", { ascending: false })

      if (!error && data) {
        setBooks(data)
      }
      setIsLoading(false)
    }

    fetchBooks()
  }, [supabase])

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return

    const { error } = await supabase.from("books").delete().eq("id", id)
    if (!error) {
      setBooks(books.filter((b) => b.id !== id))
    }
  }

  return (
    <Card className="bg-neutral-950 border-amber-600/30">
      <CardHeader>
        <CardTitle className="text-amber-400">Uploaded Books</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-gray-400">Loading...</p>
        ) : books.length === 0 ? (
          <p className="text-gray-400">No books uploaded yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-amber-600/30">
                <tr>
                  <th className="text-left py-3 px-3 text-amber-400">Title</th>
                  <th className="text-left py-3 px-3 text-amber-400">Author</th>
                  <th className="text-left py-3 px-3 text-amber-400">Category</th>
                  <th className="text-left py-3 px-3 text-amber-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="border-b border-amber-600/20 hover:bg-neutral-900">
                    <td className="py-3 px-3 text-gray-300">{book.title}</td>
                    <td className="py-3 px-3 text-gray-300">{book.author}</td>
                    <td className="py-3 px-3 text-gray-300">{book.category}</td>
                    <td className="py-3 px-3">
                      <Button onClick={() => handleDelete(book.id)} variant="destructive" size="sm">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
