import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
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
        <section className="pt-32 pb-16 px-4 md:px-8">
          <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-8 text-center">
              About BadAsh
            </h1>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                BadAsh is more than just a clothing brand—it's a movement. 
                Founded with the vision of blending street culture with premium craftsmanship, we create pieces that tell stories and make statements.
              </p>
              <p>
                Our collection features exclusive designs inspired by urban life, music, and art. 
                Each item is carefully curated to ensure the highest quality materials and timeless appeal.
              </p>
              <p>
                We're committed to sustainability, ethical production, and supporting local artists. 
                Every purchase helps fuel our mission to redefine streetwear for the modern era.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">2025</h3>
                  <p className="text-sm">Founded</p>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">8+</h3>
                  <p className="text-sm">Unique Designs</p>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">Global</h3>
                  <p className="text-sm">Community</p>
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