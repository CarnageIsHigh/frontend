export function Footer() {
  return (
    <footer id="about" className="py-16 px-4 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="mb-4">
                <h3 className="text-2xl font-bold tracking-tight text-foreground leading-none">BadAsh</h3>
                <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Clothing</span>
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Premium streetwear for those who dare to stand out. Every piece is crafted with intention, designed to
                make a statement.
              </p>
              <div className="mt-4 space-y-2">
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Phone:</span>{" "}
                  <a href="tel:8527778949" className="hover:text-foreground transition-colors">
                    8527778949
                  </a>
                </p>
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Email:</span>{" "}
                  <a href="mailto:pragyanbishtrajput@gmail.com" className="hover:text-foreground transition-colors">
                    pragyanbishtrajput@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-medium text-foreground mb-4">Shop</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/collection" className="text-muted-foreground hover:text-foreground transition-colors">
                    All Products
                  </a>
                </li>
                <li>
                  <a href="/collection" className="text-muted-foreground hover:text-foreground transition-colors">
                    New Arrivals
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-medium text-foreground mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/shipping" className="text-muted-foreground hover:text-foreground transition-colors">
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="/returns" className="text-muted-foreground hover:text-foreground transition-colors">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">2025 BadAsh Clothing. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
