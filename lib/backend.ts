import fs from "fs/promises"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const PURCHASES_FILE = path.join(DATA_DIR, "purchases.json")
const TRAFFIC_FILE = path.join(DATA_DIR, "traffic.json")

export interface PurchaseRecord {
  id: string
  createdAt: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  paymentMethod: string
  paymentDetails: string
  items: Array<{ id: string; name: string; price: number; size?: string; quantity: number }>
  total: number
}

export interface TrafficRecord {
  path: string
  timestamp: string
  referrer?: string
  userAgent?: string
}

const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json")

export interface ReviewRecord {
  id: string
  productSlug: string
  createdAt: string
  name: string
  rating: number
  title: string
  comment: string
}

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
  } catch {
    // ignore
  }
}

async function readJsonFile<T>(filePath: string, defaultValue: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8")
    return JSON.parse(raw) as T
  } catch {
    return defaultValue
  }
}

async function writeJsonFile<T>(filePath: string, data: T) {
  await ensureDataDir()
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8")
}

export async function getPurchases(): Promise<PurchaseRecord[]> {
  return readJsonFile<PurchaseRecord[]>(PURCHASES_FILE, [])
}

export async function savePurchase(purchase: PurchaseRecord) {
  const purchases = await getPurchases()
  purchases.push(purchase)
  await writeJsonFile(PURCHASES_FILE, purchases)
}

export async function getTraffic(): Promise<TrafficRecord[]> {
  return readJsonFile<TrafficRecord[]>(TRAFFIC_FILE, [])
}

export async function recordTraffic(record: TrafficRecord) {
  const traffic = await getTraffic()
  traffic.push(record)
  await writeJsonFile(TRAFFIC_FILE, traffic)
}

export async function getReviews(): Promise<ReviewRecord[]> {
  return readJsonFile<ReviewRecord[]>(REVIEWS_FILE, [])
}

export async function saveReview(review: ReviewRecord) {
  const reviews = await getReviews()
  reviews.push(review)
  await writeJsonFile(REVIEWS_FILE, reviews)
}

export type AnalyticsReport = {
  totalVisits: number
  pageViews: Record<string, number>
  totalPurchases: number
  totalRevenue: number
  conversionRate: number
  averageOrderValue: number
  latestPurchases: PurchaseRecord[]
}

export async function getAnalytics(): Promise<AnalyticsReport> {
  const traffic = await getTraffic()
  const purchases = await getPurchases()
  const pageViews: Record<string, number> = {}

  for (const record of traffic) {
    pageViews[record.path] = (pageViews[record.path] ?? 0) + 1
  }

  const totalVisits = traffic.length
  const totalPurchases = purchases.length
  const totalRevenue = purchases.reduce((sum, item) => sum + item.total, 0)
  const conversionRate = totalVisits > 0 ? (totalPurchases / totalVisits) * 100 : 0
  const averageOrderValue = totalPurchases > 0 ? totalRevenue / totalPurchases : 0
  const latestPurchases = purchases.slice(-10).reverse()

  return {
    totalVisits,
    pageViews,
    totalPurchases,
    totalRevenue,
    conversionRate: Number(conversionRate.toFixed(2)),
    averageOrderValue: Number(averageOrderValue.toFixed(2)),
    latestPurchases,
  }
}
