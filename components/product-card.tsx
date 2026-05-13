"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus, Check, Star } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string>("M")
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({ ...product, size: selectedSize })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"]

  return (
    <div
      className="group glass rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className="absolute bottom-4 right-4 w-12 h-12 glass-strong rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-70"
          aria-label={isAdded ? "Added to cart" : "Add to cart"}
        >
          {isAdded ? <Check className="w-5 h-5 text-accent" /> : <Plus className="w-5 h-5 text-foreground" />}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <Link href={`/product/${product.slug}`} className="inline-block">
              <h3 className="font-medium text-foreground text-lg leading-tight mb-1 hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground">{product.category}</p>
            {product.rating ? (
              <div className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-4 w-4 text-yellow-400" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-foreground/70">({product.reviewCount} reviews)</span>
              </div>
            ) : null}
          </div>
          <span className="text-lg font-semibold text-foreground">₹{product.price}</span>
        </div>

        {/* Size Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                selectedSize === size
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-foreground/70 hover:bg-secondary"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="mt-4 inline-flex items-center justify-center w-full rounded-2xl bg-white/10 text-sm font-medium text-foreground transition hover:bg-white/15 py-3"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
