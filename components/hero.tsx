import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-balance md:text-7xl mb-6">
            Discover Your Next
            <span className="block text-primary mt-2">Literary Adventure</span>
          </h1>
          <p className="text-lg text-muted-foreground text-balance mb-8 max-w-2xl mx-auto leading-relaxed">
            Access thousands of premium books across all genres. Download instantly and expand your digital library with
            curated collections.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base">
              Browse Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              View Categories
            </Button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 hidden lg:block" />
        <div className="absolute top-1/3 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl hidden lg:block" />
      </div>
    </section>
  )
}
