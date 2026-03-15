"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Star, Upload } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface ReviewFormProps {
  targetId: string
  targetType: "flight" | "hotel"
  onSubmit?: () => void
}

export function ReviewForm({ targetId, targetType, onSubmit }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      toast.error("Please select a rating")
      return
    }
    setLoading(true)
    setTimeout(() => {
      toast.success("Review submitted successfully!")
      setRating(0)
      setComment("")
      setLoading(false)
      onSubmit?.()
    }, 600)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <h3 className="text-base font-semibold text-foreground">Write a Review</h3>

      <div className="flex flex-col gap-2">
        <Label className="text-sm">Rating</Label>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setRating(i + 1)}
              onMouseEnter={() => setHoverRating(i + 1)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-0.5"
              aria-label={`Rate ${i + 1} stars`}
            >
              <Star
                className={cn(
                  "h-6 w-6 transition-colors",
                  (hoverRating || rating) > i
                    ? "fill-warning text-warning"
                    : "text-muted"
                )}
              />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-2 text-sm text-muted-foreground">
              {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="comment" className="text-sm">Your Review</Label>
        <Textarea
          id="comment"
          placeholder="Share your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          required
        />
      </div>

      <div>
        <Button type="button" variant="outline" size="sm" className="gap-1.5">
          <Upload className="h-3.5 w-3.5" />
          Upload Photos
        </Button>
        <p className="mt-1 text-xs text-muted-foreground">Upload up to 5 images (optional)</p>
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  )
}
