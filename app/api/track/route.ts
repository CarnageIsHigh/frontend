import { NextResponse } from "next/server"
import { recordTraffic } from "@/lib/backend"
import { getTraffic } from "@/lib/backend"

export async function POST(request: Request) {
  const body = await request.json()
  const { path, referrer, userAgent } = body as {
    path?: string
    referrer?: string
    userAgent?: string
  }

  if (!path) {
    return NextResponse.json({ error: "Path is required" }, { status: 400 })
  }

  await recordTraffic({
    path,
    timestamp: new Date().toISOString(),
    referrer,
    userAgent,
  })

  return NextResponse.json({ success: true })
}

export async function GET() {
  const traffic = await getTraffic()
  return NextResponse.json({ traffic })
}
