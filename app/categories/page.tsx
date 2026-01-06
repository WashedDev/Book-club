"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookCard } from "@/components/book-card"
import { BookOpen, Code, Briefcase, Heart, Lightbulb, Rocket } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

const categoryConfig = [
  {
    name: "Fiction",
    icon: Heart,
    description: "Dive into captivating stories and imaginative worlds",
  },
  {
    name: "Technology",
    icon: Code,
    description: "Master the latest technologies and programming skills",
  },
  {
    name: "Business",
    icon: Briefcase,
    description: "Insights and strategies for entrepreneurship and leadership",
  },
  {
    name: "Self-Improvement",
    icon: Lightbulb,
    description: "Transform your life with proven personal development strategies",
  },
  {
    name: "Science",
    icon: Rocket,
    description: "Explore the wonders of the universe and scientific discoveries",
  },
  {
    name: "Philosophy",
    icon: BookOpen,
    description: "Deep insights into life, existence, and human nature",
  },
]

export default function CategoriesPage() {
  const [categories, setCategories] = useState<
    Array<{
      name: string
      icon: any
      description: string
      books: any[]
    }>
  >([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBooks = async () => {
      const supabase = createClient()
      const { data: books, error } = await supabase.from("books").select("*").order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching books:", error)
        setLoading(false)
        return
      }

      const categorizedData = categoryConfig.map((category) => ({
        ...category,
        books: (books || []).filter((book) => book.category === category.name),
      }))

      setCategories(categorizedData)
      setLoading(false)
    }

    fetchBooks()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading categories...</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                Explore by <span className="text-primary">Category</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Browse through our curated collection of books organized by genre and topic. Find exactly what you're
                looking for.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Sections */}
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <section key={`category-${index}`} className={`py-16 ${index % 2 === 1 ? "bg-secondary/10" : ""}`}>
              <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="h-8 w-8 text-primary" />
                  <h2 className="text-3xl font-bold">{category.name}</h2>
                  <span className="text-sm text-muted-foreground">({category.books.length})</span>
                </div>
                <p className="text-muted-foreground mb-8 leading-relaxed">{category.description}</p>

                {category.books.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.books.map((book) => (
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
                  <p className="text-muted-foreground text-center py-8">
                    No books in this category yet. Be the first to upload one!
                  </p>
                )}
              </div>
            </section>
          )
        })}
      </main>

      <Footer />
    </div>
  )
}
