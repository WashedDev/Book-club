import { BookOpen, Code, Heart, Lightbulb, TrendingUp, Palette } from "lucide-react"
import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Fiction",
    icon: BookOpen,
    count: "2,450 books",
    description: "Explore worlds of imagination",
  },
  {
    name: "Technology",
    icon: Code,
    count: "1,823 books",
    description: "Stay ahead in the digital age",
  },
  {
    name: "Self-Help",
    icon: Heart,
    count: "1,567 books",
    description: "Transform your mindset",
  },
  {
    name: "Business",
    icon: TrendingUp,
    count: "1,234 books",
    description: "Build your empire",
  },
  {
    name: "Science",
    icon: Lightbulb,
    count: "987 books",
    description: "Unlock the mysteries",
  },
  {
    name: "Arts & Design",
    icon: Palette,
    count: "756 books",
    description: "Fuel your creativity",
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-3 text-balance">Explore by Category</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Navigate our curated collections spanning every interest and discipline
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.name}
                className="group p-6 border-border bg-card transition-all hover:border-primary/50 hover:bg-card/80 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                    <span className="text-xs text-primary font-medium">{category.count}</span>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
