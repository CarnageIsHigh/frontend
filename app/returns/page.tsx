import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { RotateCcw, AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react'

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />

        {/* Page Content */}
        <section className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-16">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-4">Returns & Exchanges</h1>
              <p className="text-xl text-muted-foreground">
                We want you to love your purchase. Learn about our hassle-free returns policy.
              </p>
            </div>

            {/* Return Window */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <RotateCcw className="w-8 h-8 text-accent" />
                Return Window
              </h2>

              <div className="space-y-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <p className="text-center">
                    <span className="text-4xl font-bold text-accent">7 Days</span>
                    <span className="block text-muted-foreground mt-2">to return your items from the date of delivery</span>
                  </p>
                </div>

                <p className="text-muted-foreground">
                  Items must be unused, unwashed, and in their original condition with all tags attached. The product must not show any signs of wear or use.
                </p>
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-accent" />
                Eligibility Criteria
              </h2>

              <div className="space-y-3">
                {[
                  'Item is unused and unwashed',
                  'Original tags and labels are intact',
                  'Item is in original packaging',
                  'No visible signs of wear or damage',
                  'Return initiated within 30 days of delivery',
                  'Item does not have manufacturing defects (unless eligible for warranty)',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Non-Returnable Items */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-accent" />
                Non-Returnable Items
              </h2>

              <div className="space-y-3">
                {[
                  'Items purchased with promotions or discounts (final sale)',
                  'Custom or personalized items',
                  'Sale or clearance items',
                  'Items showing signs of wear or washing',
                  'Intimates or innerwear (for hygiene reasons)',
                  'Items without original tags or packaging',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Return Process */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8">How to Return</h2>

              <div className="space-y-6">
                {[
                  {
                    step: 'Step 1',
                    title: 'Initiate Return',
                    description: 'Log into your account and navigate to your order. Click "Return" and select the reason for return.',
                  },
                  {
                    step: 'Step 2',
                    title: 'Get Return Label',
                    description: 'We\'ll email you a prepaid return shipping label. Print it and attach it to your package.',
                  },
                  {
                    step: 'Step 3',
                    title: 'Ship the Item',
                    description: 'Take the package to any courier pickup point or drop it at a collection center. Keep the tracking number.',
                  },
                  {
                    step: 'Step 4',
                    title: 'Receive Refund',
                    description: 'Once we receive and inspect your item, we\'ll process your refund within 5-7 business days.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exchange Policy */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8">Exchanges</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  We offer free exchanges within 7 days of purchase if you need a different size or color. Follow the return process above and select "Exchange" instead of "Return".
                </p>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Note:</span> If the exchanged item costs more, you'll be charged the difference. If it costs less, we'll refund the difference to your original payment method.
                  </p>
                </div>
              </div>
            </div>

            {/* Refund Policy */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8">Refund Processing</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Refunds are processed to your original payment method after we receive and inspect your returned item. Processing times are as follows:
                </p>
                <div className="space-y-3">
                  {[
                    { method: 'Credit/Debit Card', time: '5-7 business days' },
                    { method: 'Digital Wallets', time: '2-3 business days' },
                    { method: 'Net Banking', time: '3-5 business days' },
                    { method: 'UPI', time: '1-2 business days' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-4">
                      <span className="font-medium text-foreground">{item.method}</span>
                      <span className="text-accent font-semibold">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Damaged or Defective Items */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <HelpCircle className="w-8 h-8 text-accent" />
                Damaged or Defective Items
              </h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  If you receive a damaged or defective item, we'll replace it free of charge or offer a full refund.
                </p>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h3 className="font-semibold text-foreground mb-3">To claim a defective item:</h3>
                  <ol className="space-y-2 text-muted-foreground">
                    <li>1. Report the issue within 24 hours of delivery</li>
                    <li>2. Provide clear photos of the defect from multiple angles</li>
                    <li>3. Our team will verify and arrange replacement or refund</li>
                    <li>4. We'll cover all return and shipping costs</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
