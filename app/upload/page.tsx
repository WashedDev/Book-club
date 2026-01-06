"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function UploadPage() {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Fiction")
  const [coverUrl, setCoverUrl] = useState("")
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [epubFile, setEpubFile] = useState<File | null>(null)
  const [mobiFile, setMobiFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const supabase = createClient()
  const categories = [
    "Fiction",
    "Technology",
    "Business",
    "Self-Improvement",
    "Science",
    "Philosophy",
    "History",
    "Art",
    "Music",
    "Travel",
    "Cooking",
    "Sports",
    "Health",
    "Education",
    "Psychology",
    "Philosophy",
    "Religion",
    "Politics",
    "Economics",
    "Biography",
    "Mystery",
    "Romance",
  ]

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      if (!pdfFile && !epubFile && !mobiFile) {
        throw new Error("Please upload at least one file format")
      }

      // Create book record
      const { data: book, error: bookError } = await supabase
        .from("books")
        .insert({
          title,
          author,
          description,
          category,
          cover_url: coverUrl,
        })
        .select()
        .single()

      if (bookError) throw bookError

      const files = [
        { file: pdfFile, format: "pdf" },
        { file: epubFile, format: "epub" },
        { file: mobiFile, format: "mobi" },
      ]

      for (const { file, format } of files) {
        if (file) {
          // Upload file to storage
          const filePath = `books/${book.id}/${format}/${file.name}`
          const { error: uploadError } = await supabase.storage.from("books").upload(filePath, file)

          if (uploadError) throw uploadError

          // Get public URL
          const { data: urlData } = supabase.storage.from("books").getPublicUrl(filePath)

          // Create book_files record with actual file URL
          const { error: fileError } = await supabase.from("book_files").insert({
            book_id: book.id,
            format,
            file_url: urlData.publicUrl,
            file_size: file.size,
          })

          if (fileError) throw fileError
        }
      }

      setSuccess(true)
      setTitle("")
      setAuthor("")
      setDescription("")
      setCategory("Fiction")
      setCoverUrl("")
      setPdfFile(null)
      setEpubFile(null)
      setMobiFile(null)
    } catch (err) {
      console.log("[v0] Upload error:", err)
      setError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-amber-400 mb-4">Upload Your Book</h1>
            <p className="text-gray-300">
              Share your book with our community. Fill in the details and upload your files below.
            </p>
          </div>

          <Card className="bg-neutral-950 border-amber-600/30">
            <CardHeader>
              <CardTitle className="text-amber-400">Book Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <Label className="text-amber-400">Title *</Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Book title"
                    required
                    className="bg-neutral-900 border-amber-600/30 text-white"
                  />
                </div>

                <div>
                  <Label className="text-amber-400">Author *</Label>
                  <Input
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Author name"
                    required
                    className="bg-neutral-900 border-amber-600/30 text-white"
                  />
                </div>

                <div>
                  <Label className="text-amber-400">Category</Label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-900 border border-amber-600/30 rounded text-white"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label className="text-amber-400">Description</Label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Book description"
                    className="w-full px-3 py-2 bg-neutral-900 border border-amber-600/30 rounded text-white"
                    rows={4}
                  />
                </div>

                <div>
                  <Label className="text-amber-400">Cover Image URL</Label>
                  <Input
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                    placeholder="https://..."
                    className="bg-neutral-900 border-amber-600/30 text-white"
                  />
                </div>

                <div className="border-t border-amber-600/30 pt-6">
                  <h3 className="text-amber-400 font-semibold mb-4">Upload Files (At least one required)</h3>

                  <div className="space-y-2">
                    <Label className="text-amber-400">PDF File</Label>
                    <Input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                      className="bg-neutral-900 border-amber-600/30 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-amber-400">EPUB File</Label>
                    <Input
                      type="file"
                      accept=".epub"
                      onChange={(e) => setEpubFile(e.target.files?.[0] || null)}
                      className="bg-neutral-900 border-amber-600/30 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-amber-400">MOBI File</Label>
                    <Input
                      type="file"
                      accept=".mobi"
                      onChange={(e) => setMobiFile(e.target.files?.[0] || null)}
                      className="bg-neutral-900 border-amber-600/30 text-white"
                    />
                  </div>
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}
                {success && (
                  <p className="text-green-500 text-sm">
                    Book uploaded successfully! It will appear in the collections shortly.
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={isLoading || !title || !author || (!pdfFile && !epubFile && !mobiFile)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-black font-semibold"
                >
                  {isLoading ? "Uploading..." : "Upload Book"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
