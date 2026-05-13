"use client"

import { useEffect, useMemo, useState } from "react"
import { Star } from "lucide-react"

interface Review {
  id: string
  productSlug: string
  createdAt: string
  name: string
  rating: number
  title: string
  comment: string
}

interface ProductReviewsProps {
  productSlug: string
}

const getStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, index) => index + 1).map((star) => (
    <Star
      key={star}
      className={`h-4 w-4 ${star <= Math.round(rating) ? "text-yellow-400" : "text-muted-foreground/50"}`}
    />
  ))
}

export function ProductReviews({ productSlug }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState("")
  const [title, setTitle] = useState("")
  const [comment, setComment] = useState("")
  const [rating, setRating] = useState(5)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null)

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?slug=${productSlug}`)
      const data = await response.json()
      setReviews(data.reviews ?? [])
    } catch {
      setReviews([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [productSlug])

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0
    return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  }, [reviews])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name || !title || !comment) {
      setStatusType("error")
      setStatusMessage("Please fill in all review fields.")
      return
    }

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: `${Date.now()}-${Math.random()}`,
          productSlug,
          name,
          rating,
          title,
          comment,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setStatusType("success")
        setStatusMessage("Review submitted successfully.")
        setName("")
        setTitle("")
        setComment("")
        setRating(5)
        fetchReviews()
      } else {
        setStatusType("error")
        setStatusMessage("Unable to submit review. Please try again.")
      }
    } catch {
      setStatusType("error")
      setStatusMessage("Unable to submit review. Please try again.")
    }
  }

  return (
    <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
      <div className="mb-8">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="inline-flex items-center gap-2">
            {getStars(averageRating)}
          </div>
          <span className="text-foreground font-semibold">{averageRating.toFixed(1)}</span>
          <span className="text-muted-foreground">({reviews.length} reviews)</span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Share your experience and help other customers choose with confidence.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {statusMessage ? (
          <div className={`rounded-2xl px-4 py-3 text-sm ${statusType === "success" ? "bg-emerald-500/10 text-emerald-300" : "bg-destructive/10 text-destructive"}`}>
            {statusMessage}
          </div>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm text-muted-foreground">
            Your Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none focus:border-primary"
            />
          </label>
          <label className="block text-sm text-muted-foreground">
            Review Title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none focus:border-primary"
            />
          </label>
        </div>

        <div className="text-sm text-muted-foreground">
          Rating
          <div className="mt-2 flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                className={`rounded-full p-3 transition ${
                  rating === value ? "bg-primary text-primary-foreground" : "bg-white/5 text-foreground"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-sm text-muted-foreground">
          Review
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-background px-4 py-3 text-foreground outline-none focus:border-primary"
          />
        </label>

        <button type="submit" className="rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
          Submit Review
        </button>
      </form>

      <div className="mt-10 space-y-4">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading reviews…</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet. Be the first to write one!</p>
        ) : (
          reviews
            .slice()
            .reverse()
            .map((review) => (
              <div key={review.id} className="rounded-3xl bg-background/80 p-4 border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{review.title}</p>
                    <p className="text-xs text-muted-foreground">by {review.name}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-yellow-400">
                    {getStars(review.rating)}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
              </div>
            ))
        )}
      </div>
    </div>
  )
}
