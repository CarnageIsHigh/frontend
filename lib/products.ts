export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  description?: string
  fabric?: string
  fit?: string
  care?: string
  style?: string
  features?: string[]
  sizes?: string[]
  shipping?: string
  slug: string
  rating?: number
  reviewCount?: number
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[:\/\\]+/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

export const products: Product[] = [
  {
    id: "opium-logo-tee",
    name: "Opium Logo Tee",
    price: 1200,
    image: "/images/gemini-generated-image-bwdtvgbwdtvgbwdt.jpeg",
    category: "Graphic Tee",
    description: "The Opium Logo Tee is a statement piece designed to turn heads instantly. Featuring the iconic Opium logo with its signature red swirl design, this premium oversized tee captures the essence of contemporary streetwear culture. Crafted for those who appreciate bold aesthetics and cultural resonance, this shirt transforms a simple graphic into a wearable art form. The oversized silhouette creates an effortless, laid-back vibe that works beautifully with almost any bottom, from tailored trousers to vintage denim. Perfect for music enthusiasts, art lovers, and anyone seeking to make a striking impression in any setting. The design catches the light and the eye with equal measure, ensuring you stand out in any crowd.",
    fabric: "Premium ringspun cotton (100% pure cotton) with a smooth, luxurious finish that feels soft against the skin and maintains its shape through multiple washes.",
    fit: "Relaxed oversized cut with dramatically dropped shoulders and a generous body width, designed for comfort without sacrificing style. Perfect for layering or wearing solo.",
    care: "Machine wash cold with similar colors, tumble dry on low heat, iron inside out if needed. Avoid bleach to preserve the vibrant print quality.",
    style: "Wear with tapered or cargo trousers and chunky sneakers for an elevated street look. Layer under an oversized bomber jacket for added dimension. Tuck the front hem into high-waisted jeans for a modern twist.",
    features: ["Iconic graphic print", "Premium ringspun cotton", "Oversized fit with dropped shoulders", "Durable print quality", "Versatile styling options"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Ships within 2-3 business days. Free delivery on orders over ₹3000.",
    rating: 4.7,
    reviewCount: 142,
    slug: slugify("Opium Logo Tee"),
  },
  {
    id: "whole-lotta-red-tee",
    name: "Whole Lotta Red Tee",
    price: 1200,
    image: "/images/gemini-generated-image-7xn0z97xn0z97xn0.jpeg",
    category: "Limited Edition",
    description: "The Whole Lotta Red Tee is an exclusive limited edition drop that celebrates the intersection of music and visual art. This isn't just a shirt—it's a wearable piece of cultural commentary with bold graffiti-style artwork that demands attention. Designed with the modern streetwear enthusiast in mind, every detail has been meticulously crafted to create an eye-catching statement piece. The artistic prints are strategically placed to maximize visual impact while maintaining balance and sophistication. Whether you're attending a concert, hitting the streets, or making a personal statement, this tee ensures you're always the most interesting person in the room. The vintage wash gives it an instantly aged, authentic aesthetic that only improves with wear.",
    fabric: "Midweight cotton jersey (100% organic cotton) with a soft, pre-washed vintage aesthetic that becomes softer and more comfortable with every wear.",
    fit: "Standard streetwear fit with a slightly relaxed silhouette, designed specifically for easy layering while maintaining a polished look. Ideal for both oversized and fitted styling.",
    care: "Wash inside out with cold water and hang dry to preserve the vintage aesthetic and print longevity. Avoid machine drying to maintain the carefully crafted finish.",
    style: "Perfect paired with ripped or distressed jeans and a leather jacket for an edgy aesthetic. Layer over a long-sleeve white tee for a contemporary look. Tuck into high-waisted vintage denim for a retro vibe.",
    features: ["Limited edition drop", "Soft vintage texture", "Bold graffiti-style print", "Artistic placement", "Sustainable cotton blend"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Delivered in 3-4 business days with tracking included.",
    rating: 4.6,
    reviewCount: 98,
    slug: slugify("Whole Lotta Red Tee"),
  },
  {
    id: "berserk-guts-tee",
    name: "Berserk Guts Tee",
    price: 1200,
    image: "/images/gemini-generated-image-cehh99cehh99cehh.jpeg",
    category: "Anime Collection",
    description: "The Berserk Guts Tee is a dark masterpiece for anime enthusiasts and collectors alike. Featuring the legendary Black Swordsman with intricate Japanese typography, this tee is a visual feast that celebrates one of anime's most iconic characters. The dark-washed aesthetic creates immediate visual intrigue, while the premium print quality ensures the artwork remains stunning through countless wears. Designed for those who understand that fashion is a form of self-expression, this piece announces your appreciation for complex narratives and exceptional artistry. The combination of Japanese aesthetics and contemporary streetwear creates a unique fusion that turns heads and sparks conversations. Every thread tells a story of rebellion, perseverance, and artistic excellence.",
    fabric: "Premium heavyweight cotton (100% pure cotton, 250 GSM) engineered for durability and long-lasting wear, with a deep garment-dyed finish that won't fade.",
    fit: "Relaxed yet structured fit with defined shoulders and a slightly tapered waist, balancing comfort with a polished silhouette. The heavyweight fabric holds its shape beautifully.",
    care: "Machine wash cold inside out, tumble dry on low, avoid bleach and direct heat. The deep dye requires gentle handling to maintain its rich color.",
    style: "Pair with black or dark denim and combat boots for a bold anime-inspired street aesthetic. Layer under a denim jacket for contrast. Works beautifully as a statement piece under oversized outerwear.",
    features: ["High-quality garment dye", "Anime-inspired artwork", "Double-stitched hems", "Premium heavyweight fabric", "Fade-resistant color"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Ships within 1-2 business days. Express shipping available.",
    rating: 4.8,
    reviewCount: 135,
    slug: slugify("Berserk Guts Tee"),
  },
  {
    id: "berserk-shadow-tee",
    name: "Berserk Shadow Tee",
    price: 1200,
    image: "/images/berserk-shadow-tee.png",
    category: "Anime Collection",
    description: "The Berserk Shadow Tee captures the dark mystique of one of anime's most compelling narratives. With a striking warrior graphic that commands attention, this bold black tee is designed for those who appreciate nuanced storytelling and powerful visuals. The minimalist design approach—combined with the impact of the central graphic—creates an instant visual statement that resonates with fans and art enthusiasts. The monochromatic color scheme makes this piece incredibly versatile while maintaining its distinctive presence. Whether worn as a casual staple or layered into sophisticated outfits, this tee proves that sometimes less is more. The graphic's subtle depth and detail reward closer inspection, making it a conversation starter worth having.",
    fabric: "Soft combed cotton (100% premium combed cotton) with a breathable touch and gentle feel against the skin, treated for minimal shrinkage.",
    fit: "Modern streetwear cut with a generously roomy body that's comfortable without being shapeless. Perfect for those who prefer an relaxed, contemporary silhouette.",
    care: "Wash inside out with cold water, low heat tumble dry, avoid bleach. The combed cotton requires minimal care to maintain its softness.",
    style: "Great as a statement piece worn under an oversized jacket or cardigan. Pair with wide-leg trousers for a modern aesthetic. Layer with a chain necklace for added edge.",
    features: ["High-resolution print", "Minimal branding", "Comfort stretch", "Breathable fabric", "Modern cut"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Standard shipping in 3-5 days. Free returns within 14 days.",
    rating: 4.5,
    reviewCount: 84,
    slug: slugify("Berserk Shadow Tee"),
  },
  {
    id: "travis-tee",
    name: "Travis Tee",
    price: 1200,
    image: "/images/travis_tee.png",
    category: "Music Drop",
    description: "The Travis Tee is a sleek celebration of music culture and artistic excellence. Featuring concert-inspired graphics designed specifically for fans of the iconic musician, this tee transforms admiration into wearable art. The thoughtfully designed graphics capture the energy and visual language of live performances, creating a connection between the wearer and the artist. This isn't just merchandise—it's a statement of musical allegiance and aesthetic appreciation. The premium construction ensures that this collector's piece maintains its impact through years of wear and washing. Perfect for concert-goers, music lovers, and anyone seeking to express their cultural influences through fashion. The design balances visibility and sophistication, making it appropriate for virtually any social setting.",
    fabric: "Premium combed cotton (100% pure combed cotton) with a superior soft hand feel and exceptional durability, pre-treated for consistent sizing.",
    fit: "True-to-size relaxed fit with a contemporary silhouette that works beautifully for all body types. The balanced proportions ensure neither too tight nor too loose.",
    care: "Cold wash with similar colors to prevent color bleeding, low heat tumble dry. The premium cotton benefits from air drying to extend longevity.",
    style: "Pair with dark denim and fresh sneakers for a casual vibe. Layer with a lightweight jacket for dimension. Tuck into high-waisted bottoms for a styled look.",
    features: ["Collector-inspired design", "Concert-inspired graphics", "Soft stretch fabric", "Premium combed cotton", "Versatile styling"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Delivered in 3-4 business days. Track your order online.",
    rating: 4.4,
    reviewCount: 56,
    slug: slugify("Travis Tee"),
  },
  {
    id: "order-chaos-tee",
    name: "Order / Chaos Tee",
    price: 1200,
    image: "/images/order-chaos.png",
    category: "Music Drop",
    description: "The Order / Chaos Tee embodies the duality of artistic expression and cultural rebellion. Inspired by striking concert visuals and designed for high-impact street style, this piece merges conceptual depth with visual boldness. The philosophical undertones of the title make this more than just apparel—it's a conversation about balance, tension, and the beauty found in creative contradiction. Perfect for festival-goers, concert attendees, and anyone seeking to project an air of cultural awareness and aesthetic sophistication. The dramatic visual language of this tee ensures you'll be remembered wherever you go. It's the kind of piece that looks better the more you wear it, developing character and presence over time.",
    fabric: "Midweight cotton blend (90% cotton, 10% polyester) with a polished finish that resists wrinkles and maintains structure while providing comfort.",
    fit: "Relaxed silhouette with extra room in the body, designed for maximum comfort and movement while maintaining a contemporary aesthetic.",
    care: "Wash inside out with cool water, tumble dry on low heat. Do not iron the print directly. The cotton blend requires minimal care.",
    style: "Perfect for nights out or festival-ready outfits. Wear oversized with tailored trousers for contrast. Layer under a blazer for a surprisingly sophisticated look.",
    features: ["Concert-inspired graphics", "Soft and durable fabric", "Limited edition aesthetic", "Cotton blend durability", "Premium graphic placement"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    shipping: "Ships in 2-3 business days. Local delivery available.",
    rating: 4.7,
    reviewCount: 76,
    slug: slugify("Order / Chaos Tee"),
  }
]
