import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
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
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
              <p className="text-muted-foreground mb-8">Last updated: May 2026</p>

              <div className="space-y-8 text-foreground">
                <section>
                  <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    BadAsh Clothing ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>We may collect information about you in a variety of ways. The information we may collect on the site includes:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Personal Data: Personally identifiable information, such as your name, shipping address, email address, and telephone number, that you voluntarily give to us when you register with the site or when you choose to participate in various activities related to the site.</li>
                      <li>Financial Data: Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services from the site.</li>
                      <li>Data From Social Networks: User information from social networks, including your name, your social network username, location, gender, birth date, email address, profile picture, and public data for contacts if you connect your account to such social networks.</li>
                      <li>Mobile Device Data: Mobile device information, such as device ID, model, and manufacturer, and information about the location of your device, if you access the site from a mobile device.</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Use of Your Information</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the site to:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Email you regarding your order status and other related updates</li>
                      <li>Fulfill and manage purchases, orders, payments, and other transactions related to the site</li>
                      <li>Generate a personal profile about you so that future visits to the site will be personalized as possible</li>
                      <li>Increase the efficiency and operation of the site</li>
                      <li>Monitor and analyze usage and trends to improve your experience with the site</li>
                      <li>Notify you of updates to the site</li>
                      <li>Offer new products, services, and/or recommendations to you</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Disclosure of Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may share your information in the following situations: (1) By Law or to Protect Rights; (2) Third-Party Service Providers; (3) Business Transfers; (4) Third-Party Advertisers. We will not sell or distribute your personal information to third parties without your consent, except as necessary to fulfill your orders or as required by law.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Security of Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                  <div className="text-muted-foreground space-y-2">
                    <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
                    <p className="font-medium text-foreground">BadAsh Clothing</p>
                    <p>Email: pragyanbishtrajput@gmail.com</p>
                    <p>Phone: 8527778949</p>
                  </div>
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
