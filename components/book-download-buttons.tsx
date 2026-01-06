"use client"

import { Button } from "@/components/ui/button"

interface BookDownloadButtonsProps {
  bookId: string
  formats: string[]
}

export default function BookDownloadButtons({ bookId, formats }: BookDownloadButtonsProps) {
  const handleDownload = (format: string) => {
    // In a real app, you'd fetch the actual file URL from Vercel Blob or your storage
    // For now, this is a placeholder that shows how to implement downloads
    const downloadUrl = `/api/books/${bookId}/download/${format}`
    window.location.href = downloadUrl
  }

  return (
    <div className="flex flex-wrap gap-3">
      {formats.map((format) => (
        <Button
          key={format}
          onClick={() => handleDownload(format)}
          className="bg-amber-600 hover:bg-amber-700 text-black font-semibold uppercase text-sm"
        >
          Download {format.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}
