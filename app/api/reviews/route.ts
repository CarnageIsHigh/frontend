import { NextResponse } from "next/server"
import { getReviews, saveReview, ReviewRecord } from "@/lib/backend"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const slug = url.searchParams.get("slug")
  const reviews = await getReviews()

  if (slug) {
    return NextResponse.json({ reviews: reviews.filter((review) => review.productSlug === slug) })
  }

  return NextResponse.json({ reviews })
}

export async function POST(request: Request) {
  const body = await request.json()
  const review = body as ReviewRecord

  if (!review?.productSlug || !review?.name || !review?.rating || !review?.comment) {
    return NextResponse.json({ error: "Invalid review payload" }, { status: 400 })
  }

  await saveReview({
    ...review,
    createdAt: new Date().toISOString(),
  })

  return NextResponse.json({ success: true })
}
