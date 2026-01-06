import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import BookSearch from "@/components/book-search"
import { Suspense } from "react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <section className="bg-black text-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <Suspense fallback={<div className="text-gray-400">Loading books...</div>}>
              <BookSearch />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
