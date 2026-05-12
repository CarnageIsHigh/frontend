import { NextResponse } from "next/server"
import { savePurchase, getPurchases, PurchaseRecord } from "@/lib/backend"

export async function GET() {
  const purchases = await getPurchases()
  return NextResponse.json({ purchases })
}

export async function POST(request: Request) {
  const body = await request.json()
  const purchase = body as PurchaseRecord

  if (!purchase || !purchase.id || !purchase.total || !purchase.items?.length) {
    return NextResponse.json({ error: "Invalid purchase payload" }, { status: 400 })
  }

  await savePurchase(purchase)
  return NextResponse.json({ success: true })
}
