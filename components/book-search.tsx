"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Input } from "@/components/ui/input"
import Link from "next/link"

interface Book {
  id: string
  title: string
  author: string
  category: string
  cover_url: string
}

export default function BookSearch() {
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [books, setBooks] = useState<Book[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSearching, setIsSearching] = useState(false)

  const supabase = createClient()
  const categories = ["All", "Fiction", "Technology", "Business", "Self-Improvement", "Science", "Philosophy"]

  useEffect(() => {
    setIsSearching(true)
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  useEffect(() => {
    const fetchBooks = async () => {
      const { data } = await supabase.from("books").select("*").order("created_at", { ascending: false })

      if (data) {
        setBooks(data)
      }
      setIsLoading(false)
    }

    fetchBooks()

    const channel = supabase
      .channel("books_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "books",
        },
        (payload) => {
          if (payload.eventType === "DELETE") {
            setBooks((prev) => prev.filter((book) => book.id !== payload.old.id))
          } else if (payload.eventType === "INSERT") {
            setBooks((prev) => [payload.new as Book, ...prev])
          } else if (payload.eventType === "UPDATE") {
            setBooks((prev) => prev.map((book) => (book.id === payload.new.id ? (payload.new as Book) : book)))
          }
        },
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  useEffect(() => {
    let results = books

    // Filter by category
    if (selectedCategory !== "All") {
      results = results.filter((book) => book.category === selectedCategory)
    }

    if (debouncedSearchTerm) {
      results = results.filter(
        (book) =>
          book.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
      )
    }

    setFilteredBooks(results)
  }, [books, debouncedSearchTerm, selectedCategory])

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="space-y-4">
        <div className="relative">
          <Input
            type="search"
            placeholder="Search books by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-neutral-900 border-amber-600/30 text-white placeholder-gray-500"
          />
          {isSearching && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-amber-600/30 border-t-amber-600 rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-4">
        <h3 className="text-amber-400 font-semibold">Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2 px-3 rounded border text-sm transition-colors ${
                selectedCategory === cat
                  ? "bg-amber-600 text-black border-amber-600"
                  : "border-amber-600/30 text-gray-300 hover:border-amber-600/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      <div>
        <p className="text-gray-400 mb-6">
          {isLoading ? "Loading..." : `${filteredBooks.length} book${filteredBooks.length !== 1 ? "s" : ""} found`}
        </p>

        {!isLoading && filteredBooks.length === 0 ? (
          <p className="text-gray-400 text-center py-12">No books found matching your search.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="group bg-neutral-900 rounded-lg overflow-hidden hover:shadow-xl hover:shadow-amber-600/20 transition-all duration-300"
              >
                <div className="aspect-square bg-gradient-to-br from-amber-600 to-amber-900 overflow-hidden">
                  {book.cover_url ? (
                    <img
                      src={book.cover_url || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center px-4">
                        <p className="text-amber-200 text-sm font-semibold">{book.title}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-amber-400 font-bold group-hover:text-amber-300 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{book.author}</p>
                  <p className="text-gray-500 text-xs">{book.category}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
