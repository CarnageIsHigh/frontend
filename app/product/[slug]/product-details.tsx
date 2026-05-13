'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { useCart } from '@/hooks/use-cart'
import type { Product } from '@/lib/products'
import { ProductReviews } from '@/components/product-reviews'

interface ProductDetailsProps {
  product: Product
  availableSizes: string[]
}

export function ProductDetails({ product, availableSizes }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string>(availableSizes[0] || 'M')
  const [isAdded, setIsAdded] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({ ...product, size: selectedSize })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="glass rounded-[2.5rem] p-8 lg:p-12 border border-white/10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3">{product.category}</p>
        <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">{product.name}</h1>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-4xl font-bold text-foreground">₹{product.price}</span>
          <span className="text-sm text-muted-foreground">Inclusive of all taxes</span>
          {product.rating ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">{product.rating.toFixed(1)}</span>
              <span>★</span>
              <span>({product.reviewCount})</span>
            </span>
          ) : null}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mb-8">
        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className="w-full py-4 px-6 rounded-2xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {isAdded ? (
            <>
              <Check className="w-5 h-5" />
              Added to Cart
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>
        <Link
          href="/collection"
          className="w-full py-4 px-6 rounded-2xl bg-white/10 text-foreground font-medium hover:bg-white/15 transition-colors text-center"
        >
          Continue Shopping
        </Link>
      </div>

      {/* Description */}
      <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.description}</p>

      {/* Size Selection */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-[0.3em] mb-4">Select Size</h2>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {availableSizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 px-4 rounded-2xl font-medium transition-all duration-200 ${
                selectedSize === size
                  ? 'bg-primary text-primary-foreground border-2 border-primary'
                  : 'border-2 border-white/20 text-foreground hover:border-white/40 hover:bg-white/5'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <Link href="/size-guide" className="text-sm text-primary hover:text-primary/80 transition-colors">
          View Size Guide →
        </Link>
      </div>

      {/* Product Details Grid */}
      <div className="space-y-4 mb-8">
        <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-accent" />
            Fabric
          </h3>
          <p className="text-sm text-muted-foreground">{product.fabric}</p>
        </div>

        <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-accent" />
            Fit
          </h3>
          <p className="text-sm text-muted-foreground">{product.fit}</p>
        </div>

        <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-accent" />
            Care Instructions
          </h3>
          <p className="text-sm text-muted-foreground">{product.care}</p>
        </div>

        <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-accent" />
            Style Tips
          </h3>
          <p className="text-sm text-muted-foreground">{product.style}</p>
        </div>

        {product.features && product.features.length > 0 && (
          <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" />
              Key Features
            </h3>
            <ul className="space-y-2">
              {product.features.map((feature) => (
                <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Check className="w-4 h-4 text-accent" />
            Shipping & Delivery
          </h3>
          <p className="text-sm text-muted-foreground">{product.shipping}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className="w-full py-4 px-6 rounded-2xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {isAdded ? (
            <>
              <Check className="w-5 h-5" />
              Added to Cart
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>
        <Link
          href="/collection"
          className="w-full py-4 px-6 rounded-2xl bg-white/10 text-foreground font-medium hover:bg-white/15 transition-colors text-center"
        >
          Continue Shopping
        </Link>
      </div>
      <div className="mt-10">
        <ProductReviews productSlug={product.slug} />
      </div>
    </div>
  )
}
