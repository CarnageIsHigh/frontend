"use client"

import { ProductCard } from "./product-card"
import { products } from "@/lib/products"

export function ProductGrid() {
  return (
    <section id="products" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4">Featured Pieces</h2>
          <p className="text-muted-foreground text-lg">Limited edition drops, curated for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
