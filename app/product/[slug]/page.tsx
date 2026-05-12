import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

import { products } from '@/lib/products'
import { ProductDetails } from './product-details'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    notFound()
  }

  const availableSizes = product.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Back Navigation */}
        <div className="sticky top-0 z-40 px-4 py-4 md:px-8 bg-background/50 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Collection</span>
            </Link>
          </div>
        </div>

        {/* Product Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Product Image */}
              <div className="glass rounded-[2.5rem] overflow-hidden border border-white/10">
                <div className="relative aspect-square bg-muted/20">
                  <Image
                    src={product.image || '/placeholder.svg'}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    priority
                  />
                </div>
              </div>

              {/* Product Details - Client Component */}
              <ProductDetails product={product} availableSizes={availableSizes} />
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Explore More</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products
                .filter((p) => p.slug !== product.slug)
                .slice(0, 3)
                .map((relatedProduct) => (
                  <Link
                    key={relatedProduct.slug}
                    href={`/product/${relatedProduct.slug}`}
                    className="group glass rounded-3xl overflow-hidden hover:border-white/30 border border-white/10 transition-all"
                  >
                    <div className="relative aspect-square overflow-hidden bg-muted/30">
                      <Image
                        src={relatedProduct.image || '/placeholder.svg'}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{relatedProduct.category}</p>
                      <p className="text-lg font-bold text-foreground">₹{relatedProduct.price}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
