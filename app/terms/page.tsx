import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />

        <section className="py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-3xl p-8 md:p-12 border border-white/10">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Terms and Conditions</h1>
              <p className="text-muted-foreground mb-8">Last updated: May 2026</p>

              <div className="space-y-8 text-foreground">
                <section>
                  <h2 className="text-2xl font-semibold mb-4">Agreement to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and BadAsh Clothing ("we," "us," "our," or "Company"), concerning your access to and use of the website and all related applications, services, tools, and materials available.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>By accessing and using this website, you warrant that you are at least 18 years of age and possess the legal authority to enter into this agreement. You agree to:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Not access the site for any unlawful purpose or in violation of any laws or regulations</li>
                      <li>Not use the site in any way that could damage, disable, overburden, or impair the site</li>
                      <li>Not obtain or attempt to obtain any materials or information through any means not intentionally made available or provided for by us</li>
                      <li>Not attempt to gain unauthorized access to any portion or feature of the site</li>
                      <li>Not circumvent, bypass, or attempt to circumvent or bypass any security or technological measure implemented on the site</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Product Information and Pricing</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>We strive to provide accurate and complete product information and pricing on our site. However:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>We do not warrant that product descriptions, pricing, or other content on the site is accurate, complete, or error-free</li>
                      <li>We reserve the right to correct any errors, inaccuracies, or omissions and to change or update information or cancel orders at any time without prior notice</li>
                      <li>Product prices are subject to change without notice</li>
                      <li>We reserve the right to limit the quantities available for purchase of any product</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Order Acceptance and Cancellation</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household, or per order. These restrictions may include orders by the same customer account, payment method, or shipping address.</p>
                    <p>You may cancel your order within 24 hours of placing it. Orders cannot be cancelled after they have been shipped.</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Return and Refund Policy</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>We offer returns within 30 days of purchase. To be eligible for a return:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>The item must be unused and in its original condition</li>
                      <li>The item must include all original packaging and materials</li>
                      <li>The item must have the original price tag attached</li>
                      <li>A valid proof of purchase must be provided</li>
                    </ul>
                    <p className="mt-4">Non-returnable items include: Clearance items, items marked as final sale, and customized products. Refunds will be processed within 7-10 business days of receiving and inspecting the returned item.</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    In no event shall the Company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Company's site, even if the Company or an authorized representative has been notified orally or in writing of the possibility of such damage.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts located in India.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
                  <div className="text-muted-foreground space-y-2">
                    <p>If you have any questions about these Terms and Conditions, please contact us at:</p>
                    <p className="font-medium text-foreground">BadAsh Clothing</p>
                    <p>Email: pragyanbishtrajput@gmail.com</p>
                    <p>Phone: 8527778949</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect. Your continued use of the site following the posting of revised Terms means that you accept and agree to the changes.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
