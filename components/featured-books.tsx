"use client"

import { useEffect, useState } from "react"
import { BookCard } from "@/components/book-card"
import { createClient } from "@/lib/supabase/client"

export function FeaturedBooks() {
  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    const fetchFeaturedBooks = async () => {
      const { data } = await supabase.from("books").select("*").order("created_at", { ascending: false }).limit(6)

      if (data) {
        setBooks(data)
      }
      setLoading(false)
    }

    fetchFeaturedBooks()

    const channel = supabase
      .channel("featured_books_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "books",
        },
        async (payload) => {
          if (payload.eventType === "DELETE") {
            setBooks((prev) => prev.filter((book) => book.id !== payload.old.id))
          } else {
            // Refetch featured books to maintain limit of 6 and proper ordering
            const { data } = await supabase.from("books").select("*").order("created_at", { ascending: false }).limit(6)
            if (data) {
              setBooks(data)
            }
          }
        },
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <p className="text-muted-foreground">Loading featured books...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-3 text-balance">Featured Collection</h2>
          <p className="text-muted-foreground leading-relaxed">Handpicked titles from our extensive library</p>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {books.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                cover={book.cover_image_url || "/placeholder.svg"}
                downloads={`${Math.floor(Math.random() * 100)}K`}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No books available yet.</p>
        )}
      </div>
    </section>
  )
}
