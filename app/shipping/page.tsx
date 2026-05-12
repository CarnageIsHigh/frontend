import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Truck, AlertCircle, CheckCircle2 } from 'lucide-react'

export default function ShippingPage() {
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
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-4">Shipping Policy</h1>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about our shipping process and delivery options.
              </p>
            </div>

            {/* Shipping Methods */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <Truck className="w-8 h-8 text-accent" />
                Shipping Methods
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-accent pl-6 py-2">
                  <h3 className="font-semibold text-foreground text-lg mb-2">Standard Shipping</h3>
                  <p className="text-muted-foreground mb-3">
                    Delivery within 5-7 business days across India
                  </p>
                  <p className="text-sm text-accent font-medium">₹99 or FREE on orders above ₹1,000</p>
                </div>
              </div>
            </div>

            {/* Processing Time */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10 mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-accent" />
                Processing Time
              </h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  All orders are processed within 1-2 business days. Processing does not include shipping time. Orders are usually dispatched within 24 hours of confirmation.
                </p>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Note:</span> Orders placed on weekends or public holidays will be processed on the next working day.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="glass rounded-3xl p-8 lg:p-12 border border-white/10">
              <h2 className="text-3xl font-bold text-foreground mb-8">Shipping Terms & Conditions</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">Order Tracking</h3>
                  <p className="text-muted-foreground">
                    Once your order is dispatched, you'll receive a tracking number via email and SMS. You can use this to track your shipment in real-time.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">Delivery Attempts</h3>
                  <p className="text-muted-foreground">
                    If the courier is unable to deliver on the first attempt, they will try again within 2-3 days. If the package cannot be delivered, we will initiate a return.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">Signature on Delivery</h3>
                  <p className="text-muted-foreground">
                    For orders above ₹5,000, a signature is required at delivery. You can authorize an adult family member to receive the package on your behalf.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">Delayed Deliveries</h3>
                  <p className="text-muted-foreground">
                    While we strive for on-time delivery, delays may occur due to weather, traffic, or unforeseen circumstances. Contact our support team if your order is significantly delayed.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">Risk of Loss</h3>
                  <p className="text-muted-foreground">
                    Goods become your responsibility once delivered to your address. We recommend checking packages immediately upon receipt. Report any damage within 24 hours.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-3">International Shipping</h3>
                  <p className="text-muted-foreground">
                    We currently do not offer international shipping. All deliveries are within India only.
                  </p>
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
