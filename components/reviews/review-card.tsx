"use client"

import { useState } from "react"
import type { Review } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Star, ThumbsUp, Flag } from "lucide-react"
import { toast } from "sonner"

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount)
  const [marked, setMarked] = useState(false)

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {review.userName.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{review.userName}</p>
            <p className="text-xs text-muted-foreground">{review.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < review.rating ? "fill-warning text-warning" : "text-muted"}`}
            />
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-foreground">{review.comment}</p>

      <div className="mt-4 flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-xs"
          onClick={() => {
            if (!marked) {
              setHelpfulCount((c) => c + 1)
              setMarked(true)
            }
          }}
          disabled={marked}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          Helpful ({helpfulCount})
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-xs text-muted-foreground"
          onClick={() => toast.info("Review has been flagged for moderation")}
        >
          <Flag className="h-3.5 w-3.5" />
          Flag
        </Button>
      </div>
    </div>
  )
}
