import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface BookCardProps {
  title: string
  author: string
  category: string
  cover: string
  downloads: string
}

export function BookCard({ title, author, category, cover, downloads }: BookCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card transition-all hover:border-primary/50">
      <div className="relative aspect-[7/10] overflow-hidden bg-secondary">
        <img
          src={cover || "/placeholder.svg"}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
          <div className="absolute bottom-4 left-4 right-4">
            <Button size="sm" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-primary">{category}</span>
        </div>
        <h3 className="font-semibold text-sm mb-1 line-clamp-2 text-pretty">{title}</h3>
        <p className="text-xs text-muted-foreground mb-2">{author}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{downloads} downloads</span>
        </div>
      </div>
    </Card>
  )
}
