import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookOpen, Download, Users, Globe } from "lucide-react"

const stats = [
  {
    icon: BookOpen,
    value: "10,000+",
    label: "Books Available",
  },
  {
    icon: Download,
    value: "2M+",
    label: "Total Downloads",
  },
  {
    icon: Users,
    value: "500K+",
    label: "Active Readers",
  },
  {
    icon: Globe,
    value: "150+",
    label: "Countries Served",
  },
]

const values = [
  {
    title: "Quality Content",
    description:
      "We curate only the finest collection of books across all genres, ensuring every download is worthwhile.",
  },
  {
    title: "Free Access",
    description: "Knowledge should be accessible to everyone. All our books are available for free download.",
  },
  {
    title: "Easy Discovery",
    description: "Our intuitive categorization and search features help you find exactly what you're looking for.",
  },
  {
    title: "Community Driven",
    description:
      "Built by readers, for readers. We listen to our community and continuously improve based on feedback.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-secondary/20 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
                About <span className="text-primary">Lore Book Club</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Empowering readers worldwide with free access to knowledge and literature since 2024.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At Lore Book Club, we believe that access to knowledge should be universal. Our mission is to provide a
                comprehensive digital library where readers from all walks of life can discover, download, and enjoy
                books across every genre imaginable.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We've built a platform that combines the elegance of a traditional library with the convenience of
                modern technology, making it easier than ever to explore new authors, discover hidden gems, and expand
                your horizons through reading.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-secondary/10 border-y border-border">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="flex flex-col items-center text-center">
                    <div className="bg-primary/10 rounded-full p-4 mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {values.map((value) => (
                <div key={value.title} className="bg-secondary/20 border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Built with Passion</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Lore Book Club is maintained by a dedicated team of book lovers, developers, and designers who share a
                common vision: making quality literature accessible to everyone, everywhere.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're constantly working to improve your experience, adding new features, and expanding our collection.
                Thank you for being part of our community.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
