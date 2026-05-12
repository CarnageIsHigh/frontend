import { getAnalytics, getTraffic, getPurchases } from "@/lib/backend"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdminToolbar } from "@/components/admin-toolbar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function DashboardPage() {
  const analytics = await getAnalytics()
  const trafficRecords = await getTraffic()
  const purchaseRecords = await getPurchases()
  const pages = Object.entries(analytics.pageViews).sort((a, b) => b[1] - a[1])

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />
        <div className="container mx-auto px-4 py-6">
          <AdminToolbar />
        </div>
        <section className="container mx-auto px-4 py-10">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">Admin Analytics</p>
            <h1 className="text-5xl font-bold text-foreground">Traffic & Conversion Dashboard</h1>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              View page traffic, conversion rates, revenue, and recent purchases from your store.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Total Visits</p>
              <p className="text-4xl font-bold text-foreground">{analytics.totalVisits}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Purchases</p>
              <p className="text-4xl font-bold text-foreground">{analytics.totalPurchases}</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Conversion Rate</p>
              <p className="text-4xl font-bold text-foreground">{analytics.conversionRate}%</p>
            </div>
            <div className="glass rounded-3xl p-6 border border-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Total Revenue</p>
              <p className="text-4xl font-bold text-foreground">₹{analytics.totalRevenue.toFixed(2)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold text-foreground mb-4">Top Pages</h2>
              <div className="space-y-3">
                {pages.length === 0 ? (
                  <p className="text-muted-foreground">No page views recorded yet.</p>
                ) : (
                  pages.map(([page, count]) => (
                    <div key={page} className="flex items-center justify-between gap-2 px-3 py-3 rounded-2xl bg-white/5">
                      <span className="text-foreground">{page}</span>
                      <span className="text-muted-foreground">{count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="glass rounded-3xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Purchases</h2>
              <div className="space-y-4">
                {analytics.latestPurchases.length === 0 ? (
                  <p className="text-muted-foreground">No purchases recorded yet.</p>
                ) : (
                  analytics.latestPurchases.map((purchase) => (
                    <div key={purchase.id} className="rounded-3xl bg-white/5 p-4">
                      <p className="text-sm text-muted-foreground">{new Date(purchase.createdAt).toLocaleString()}</p>
                      <p className="text-foreground font-medium">{purchase.name}</p>
                      <p className="text-muted-foreground">₹{purchase.total.toFixed(2)} • {purchase.paymentMethod.toUpperCase()}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-foreground mb-4">Average Order Value</h2>
            <p className="text-3xl font-bold text-foreground">₹{analytics.averageOrderValue.toFixed(2)}</p>
            <p className="mt-2 text-muted-foreground">Based on the total recorded purchases.</p>
          </div>
        </section>
        <section className="container mx-auto px-4 pb-10">
          <div className="glass rounded-3xl p-6 border border-white/10">
            <Tabs defaultValue="analytics">
              <TabsList>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="traffic">Traffic</TabsTrigger>
                <TabsTrigger value="purchases">Purchase Records</TabsTrigger>
              </TabsList>
              <TabsContent value="analytics" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="rounded-3xl bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Visits</p>
                    <p className="text-3xl font-bold text-foreground">{analytics.totalVisits}</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Revenue</p>
                    <p className="text-3xl font-bold text-foreground">₹{analytics.totalRevenue.toFixed(2)}</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">Conversion</p>
                    <p className="text-3xl font-bold text-foreground">{analytics.conversionRate}%</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="traffic" className="mt-6">
                <div className="overflow-x-auto rounded-3xl bg-white/5 border border-white/10 p-4">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-muted-foreground border-b border-white/10">
                        <th className="py-3 px-2">Timestamp</th>
                        <th className="py-3 px-2">Path</th>
                        <th className="py-3 px-2">Views</th>
                        <th className="py-3 px-2">Referrer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trafficRecords.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-4 text-muted-foreground">No traffic records yet.</td>
                        </tr>
                      ) : (
                        trafficRecords.map((record) => (
                          <tr key={`${record.timestamp}-${record.path}`} className="border-b border-white/10">
                            <td className="py-3 px-2 text-muted-foreground">{new Date(record.timestamp).toLocaleString()}</td>
                            <td className="py-3 px-2 text-foreground">{record.path}</td>
                            <td className="py-3 px-2 text-muted-foreground">1</td>
                            <td className="py-3 px-2 text-muted-foreground">{record.referrer || "Direct"}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              <TabsContent value="purchases" className="mt-6">
                <div className="overflow-x-auto rounded-3xl bg-white/5 border border-white/10 p-4">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-muted-foreground border-b border-white/10">
                        <th className="py-3 px-2">Date</th>
                        <th className="py-3 px-2">Customer</th>
                        <th className="py-3 px-2">Amount</th>
                        <th className="py-3 px-2">Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchaseRecords.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-4 text-muted-foreground">No purchases recorded yet.</td>
                        </tr>
                      ) : (
                        purchaseRecords.map((purchase) => (
                          <tr key={purchase.id} className="border-b border-white/10">
                            <td className="py-3 px-2 text-muted-foreground">{new Date(purchase.createdAt).toLocaleString()}</td>
                            <td className="py-3 px-2 text-foreground">{purchase.name}</td>
                            <td className="py-3 px-2 text-foreground">₹{purchase.total.toFixed(2)}</td>
                            <td className="py-3 px-2 text-muted-foreground">{purchase.paymentMethod.toUpperCase()}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
        <Footer />
      </div>
    </main>
  )
}
