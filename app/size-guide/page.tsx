'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />

        <section className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Size Guide</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Find your perfect fit using our comprehensive size chart. All measurements are in inches and represent the finished garment dimensions.
            </p>

            {/* Size Chart */}
            <div className="glass rounded-[2.5rem] p-8 border border-white/10 mb-12 overflow-x-auto">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Oversized T-Shirt Measurements</h2>
              
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Size</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Chest Width</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Shoulder Width</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Length</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Sleeve Length</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">XS</td>
                    <td className="py-4 px-4 text-muted-foreground">18.5"</td>
                    <td className="py-4 px-4 text-muted-foreground">16"</td>
                    <td className="py-4 px-4 text-muted-foreground">26.5"</td>
                    <td className="py-4 px-4 text-muted-foreground">8.5"</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">S</td>
                    <td className="py-4 px-4 text-muted-foreground">20"</td>
                    <td className="py-4 px-4 text-muted-foreground">17"</td>
                    <td className="py-4 px-4 text-muted-foreground">27"</td>
                    <td className="py-4 px-4 text-muted-foreground">8.75"</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">M</td>
                    <td className="py-4 px-4 text-muted-foreground">22"</td>
                    <td className="py-4 px-4 text-muted-foreground">18"</td>
                    <td className="py-4 px-4 text-muted-foreground">28"</td>
                    <td className="py-4 px-4 text-muted-foreground">9"</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">L</td>
                    <td className="py-4 px-4 text-muted-foreground">24"</td>
                    <td className="py-4 px-4 text-muted-foreground">19.5"</td>
                    <td className="py-4 px-4 text-muted-foreground">29"</td>
                    <td className="py-4 px-4 text-muted-foreground">9.25"</td>
                  </tr>
                  <tr className="border-b border-white/10 hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">XL</td>
                    <td className="py-4 px-4 text-muted-foreground">26"</td>
                    <td className="py-4 px-4 text-muted-foreground">21"</td>
                    <td className="py-4 px-4 text-muted-foreground">30"</td>
                    <td className="py-4 px-4 text-muted-foreground">9.5"</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-medium text-foreground">XXL</td>
                    <td className="py-4 px-4 text-muted-foreground">28"</td>
                    <td className="py-4 px-4 text-muted-foreground">22.5"</td>
                    <td className="py-4 px-4 text-muted-foreground">31"</td>
                    <td className="py-4 px-4 text-muted-foreground">9.75"</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* How to Measure */}
            <div className="glass rounded-[2.5rem] p-8 border border-white/10 mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-6">How to Measure</h2>
              
              <div className="space-y-6">
                <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
                  <h3 className="font-semibold text-foreground mb-2">Chest Width</h3>
                  <p className="text-muted-foreground">
                    Measure across the front of your chest at the widest point, about 1 inch below your armpits. Lay a fitted shirt flat and measure side to side across the front.
                  </p>
                </div>

                <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
                  <h3 className="font-semibold text-foreground mb-2">Shoulder Width</h3>
                  <p className="text-muted-foreground">
                    Measure from the edge of one shoulder bone to the edge of the other. This should be taken across your back at the widest point of the shoulders.
                  </p>
                </div>

                <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
                  <h3 className="font-semibold text-foreground mb-2">Length</h3>
                  <p className="text-muted-foreground">
                    Measure from the shoulder seam down to the bottom hem of the shirt. For oversized fits, the shirt should hit around mid-hip.
                  </p>
                </div>

                <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
                  <h3 className="font-semibold text-foreground mb-2">Sleeve Length</h3>
                  <p className="text-muted-foreground">
                    Measure from the center back neck, across the shoulder, and down the outer arm to your wrist. This is the typical short sleeve measurement.
                  </p>
                </div>
              </div>
            </div>

            {/* Fit Information */}
            <div className="glass rounded-[2.5rem] p-8 border border-white/10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Fit Information</h2>
              
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Oversized Fit:</span> Our oversized t-shirts are designed to be relaxed and spacious. We recommend choosing your usual size or going one size down if you prefer a tighter oversized fit.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Between Sizes:</span> If you fall between two sizes, consider your preferred fit. For a more relaxed look, size up. For a more fitted oversized aesthetic, size down.
                </p>
                <p>
                  <span className="font-semibold text-foreground">First Time Buyers:</span> We recommend comparing your measurements with our size chart rather than relying solely on typical sizing conventions.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Care Tips:</span> After washing, lay flat to dry to maintain the shape. This preserves the oversized proportions and extends garment life.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}