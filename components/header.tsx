"use client"

import Link from "next/link"
import { BookOpen, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-amber-600/30 bg-black/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-amber-400" />
          <span className="text-xl font-semibold tracking-tight text-amber-400">Lore Book Club</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400">
            Collections
          </Link>
          <Link href="/categories" className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400">
            Categories
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400">
            About
          </Link>
          <Link href="/upload" className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400">
            Upload
          </Link>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-amber-400 hover:text-amber-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-amber-600/30 bg-black md:hidden">
          <nav className="container mx-auto flex flex-col space-y-4 px-4 py-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Collections
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Categories
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/upload"
              className="text-sm font-medium text-gray-300 transition-colors hover:text-amber-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Upload
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
