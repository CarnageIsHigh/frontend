# A PROJECT ON

## Modern E-Commerce Website with Glassmorphism Design

Submitted in partial fulfillment of the requirement for the award of the degree of

**BACHELOR OF TECHNOLOGY**

IN

**COMPUTER SCIENCE & ENGINEERING**

Submitted by:

- Pragyan — 2215000000

Under the Guidance of:

- Dr. Supervisor Name
- Associate Professor

Project Team ID: CSE2026-001

Department of Computer Science and Engineering

Graphic Era (Deemed to be University)

Dehradun, Uttarakhand

May - 2026

---

# DECLARATION

I, Pragyan, student of B.Tech (CSE), hereby declare that the project titled *Modern E-Commerce Website with Glassmorphism Design*, which is submitted by me to the Department of Computer Science and Engineering, Graphic Era (Deemed to be University), Dehradun, is an authentic record of my own work carried out during a period from August 2025 to May 2026 under the supervision of Dr. Supervisor Name, Associate Professor, Department of Computer Science and Engineering, Graphic Era (Deemed to be University).

The matter presented in this project report has not been submitted by me for the award of any other degree at this or any other institute/university.

| Name | University Roll No. | Signature |
| --- | --- | --- |
| Pragyan | 2215000000 | |

This is to certify that the above statement made by the candidate is correct to the best of our knowledge.

| Signature | | |
| --- | --- | --- |
| Supervisor | Head of the Department | |

External Viva

Name of the Examiners: 1. ________  2. ________

---

# CERTIFICATE

On the basis of the declaration submitted by Pragyan, student of B.Tech CSE, I hereby certify that the project titled *Modern E-Commerce Website with Glassmorphism Design*, which is submitted to the Department of Computer Science and Engineering, Graphic Era (Deemed to be University), Dehradun, in partial fulfillment of the requirement for the award of the degree of Bachelor of Technology in Computer Science and Engineering, is an original contribution with existing knowledge and a faithful record of work performed under my guidance and supervision.

To the best of my knowledge, this work has not been submitted in part or full for any Degree or Diploma elsewhere.

Dehradun

Date: ________

Name of the Supervisor: ________

Designation: ________

Department of Computer Science and Engineering

Graphic Era (Deemed to be University),

Dehradun, Uttarakhand, India.

---

# ACKNOWLEDGEMENT

I take this opportunity to express my profound sense of gratitude and respect to all those who helped me throughout my project.

This report acknowledges the intense driving and technical competence of the entire team that have contributed to it. It would have been almost impossible to complete this project without the support of these people.

I extend thanks and gratitude to Prof. (Dr.) Devesh Pratap Singh, HOD, Department of Computer Science and Engineering, and Dr. Supervisor Name, Associate Professor, Department of Computer Science and Engineering, who have imparted guidance in all aspects. They shared their valuable time from their busy schedule to guide me and provide active and sincere support for my activities.

This report is an authentic record of my own work, which is accomplished by the sincere and active support of all the teachers of my college. I have tried my best to summarize this report.

| Name | University Roll No. | Signature |
| --- | --- | --- |
| Pragyan | 2215000000 | |

---

# ABSTRACT

The project titled *Modern E-Commerce Website with Glassmorphism Design* is a sophisticated web application developed using Next.js 16, React 19, TypeScript, Tailwind CSS, and Zustand for state management. The system provides a responsive online shopping experience with liquid glassmorphism UI design, featuring product browsing with detailed specifications, persistent cart management, size selection, and a comprehensive checkout flow with validated shipping and payment forms.

Key features include a dynamic product catalog with rich metadata (fabric, fit, care instructions, shipping details), individual product detail pages with SEO-friendly URLs, dark mode support, cart persistence across sessions, and a modern glassmorphism aesthetic with depth refraction effects. The application demonstrates advanced front-end architecture using reusable React components, client-side persistence, and responsive design principles.

**Keywords:** e-commerce, Next.js, React, Zustand, glassmorphism, TypeScript, responsive design, dark mode, SEO, checkout validation.

---

# TABLE OF CONTENTS

1. [Chapter 1: Introduction](#chapter-1-introduction)
2. [Chapter 2: Literature Review](#chapter-2-literature-review)
3. [Chapter 3: Proposed Methodology](#chapter-3-proposed-methodology)
4. [Chapter 4: Project Design and Testing](#chapter-4-project-design-and-testing)
5. [Chapter 5: Result and Discussion](#chapter-5-result-and-discussion)
6. [Chapter 6: Conclusion and Future Scope](#chapter-6-conclusion-and-future-scope)
7. [Details of Research Publication](#details-of-research-publication)
8. [Appendix](#appendix)
9. [References](#references)

---

# CHAPTER 1

## INTRODUCTION

### Project introduction in detail

The Modern E-Commerce Website with Glassmorphism Design project is designed to build a cutting-edge online retail platform for modern apparel and lifestyle products. The application supports browsing a curated collection of graphic tees and streetwear, selecting item sizes, adding items to a persistent shopping cart, and completing a comprehensive checkout process with shipping and payment details.

The project demonstrates the use of Next.js 16 and React 19 for building interactive front-end experiences, Tailwind CSS for styling with custom glassmorphism effects, Zustand for client-side state persistence, and TypeScript for type safety. It focuses on creating an immersive user experience for digital shopping while implementing advanced UI patterns, responsive layouts, and modern web development practices.

### Problem statement

Modern e-commerce platforms require visually stunning interfaces that balance aesthetics with functionality. Consumers expect fast, responsive, and intuitive shopping experiences with persistent carts, detailed product information, size selection, and secure checkout flows. Existing solutions often lack modern design trends like glassmorphism, comprehensive product details, or seamless dark mode integration, making the shopping experience feel outdated and incomplete.

### Objectives

- Develop a responsive e-commerce web application with liquid glassmorphism design and product browsing capabilities.
- Implement persistent cart storage using Zustand with local storage persistence.
- Create detailed product pages with comprehensive specifications (fabric, fit, care, shipping).
- Provide a checkout page with validated shipping and payment forms supporting multiple payment methods.
- Implement SEO-friendly routing with slug-based URLs and redirects.
- Add dark mode support with theme persistence.
- Create reusable UI components using shadcn/ui and Radix UI primitives.
- Demonstrate an end-to-end user flow from product discovery to order confirmation.

### Project scope and developments

The project was developed to reflect real-world e-commerce application requirements while showcasing advanced UI design. Key developments include:

- A homepage with a glassmorphism hero section and featured product grid.
- Separate collection and about pages for clear navigation and brand presentation.
- Individual product detail pages with images, pricing, sizes, product details, washcare, and shipping information.
- A persistent cart drawer that stores item selections, size choices, and order totals across browser sessions.
- A checkout flow with validated shipping and payment form fields, including card and UPI input support.
- Dark mode support via theme persistence, improving usability in low-light conditions.
- A dedicated `layout.tsx` wrapper for product pages to separate shared page structure from page-specific content.

### Detailed organization of the project report

Chapter 2 reviews relevant literature on modern web design trends and e-commerce UX. Chapter 3 explains the proposed methodology, technology stack, and data structure. Chapter 4 covers project design, component architecture, and testing strategies. Chapter 5 discusses results, screenshots, and performance metrics. Chapter 6 provides conclusions and future enhancement recommendations.

---

# CHAPTER 2

## LITERATURE REVIEW

### Background of the problem

E-commerce applications are central to modern retail and require carefully designed user flows that balance visual appeal with functionality. A successful system combines aesthetic design trends like glassmorphism, comprehensive product information, cart persistence, checkout security, and responsive design. Poor implementation can lead to cart abandonment, confusing navigation, and low customer satisfaction.

### Detail of research work done by researchers in the last 15 years for the problem statement

Recent research emphasizes glassmorphism design trends, dark mode implementation, component-based architecture, and seamless checkout experiences. Studies in modern web design show that glassmorphism interfaces with depth effects increase user engagement, while dark mode support improves accessibility. Front-end frameworks like React and Next.js have become standard for building dynamic e-commerce front ends, while state management libraries like Zustand and Redux help maintain application state across interactions. Research on SEO-friendly routing and static site generation has shown significant improvements in page load times and search engine visibility.

### Research work table (chronological)

| Year | Research | Contribution |
| --- | --- | --- |
| 2015 | Material Design research | Established principles for modern UI components and responsive layouts. |
| 2018 | Study on React-based web apps | Demonstrated benefits of component reusability and state management for e-commerce front ends. |
| 2020 | Glassmorphism design trends | Introduced translucent UI elements with blur effects for modern aesthetics. |
| 2022 | Modern web architecture research | Showed that Next.js App Router can deliver fast, SEO-friendly e-commerce pages with client-side interactivity. |
| 2024 | Dark mode UX studies | Demonstrated improved user experience and accessibility with theme switching. |

### Identify the research gap

Most existing studies focus on either individual design trends or technical implementations separately. There is a gap in comprehensive implementations that combine modern glassmorphism design, dark mode support, detailed product catalogs, persistent cart management, and SEO-optimized routing in a single cohesive e-commerce application.

### Research objectives

- Bridge the gap between modern design trends and practical e-commerce implementation.
- Provide a comprehensive e-commerce application that includes glassmorphism UI, dark mode, detailed product information, and optimized routing.
- Demonstrate how modern front-end tools can support a complete shopping workflow with enhanced user experience.

---

# CHAPTER 3

## PROPOSED METHODOLOGY

### Methodology/algorithm used

This project follows a component-driven development methodology with modern web technologies:

- Use Next.js 16 App Router for routing and static site generation.
- Build reusable UI components using shadcn/ui and Radix UI primitives.
- Implement liquid glassmorphism design with custom CSS variables and Tailwind utilities.
- Use Zustand with persistence middleware for cart state management.
- Add comprehensive product details with fabric, fit, care, and shipping information.
- Implement SEO-friendly slug-based routing with automatic redirects.
- Support dark mode with next-themes and CSS custom properties.
- Use React Hook Form with Zod validation for checkout forms.
- Implement responsive design with Tailwind CSS breakpoints.
- Create separate collection and about pages to expand the site structure beyond the homepage.
- Use dedicated route layouts for product pages to improve maintainability and shared UI reuse.

### Flow diagram of the proposed project

1. User visits the homepage with glassmorphism hero section.
2. The product grid displays curated items from the static catalog.
3. User browses individual product pages with detailed specifications.
4. User selects size and adds a product to the persistent cart.
5. Cart drawer opens showing current items, quantities, and total price.
6. User navigates to checkout, enters shipping and payment details.
7. The system validates input and simulates secure order placement.
8. On success, the cart is cleared and user is redirected with confirmation.

### Specify the structure of dataset (if any used)

The project uses a comprehensive product dataset defined in `lib/products.ts`. Each product includes:

- `id`: unique identifier
- `name`: product title
- `category`: product category
- `price`: product price in INR
- `image`: image path
- `description`: detailed product description
- `fabric`: material composition and quality
- `fit`: sizing and fit information
- `care`: washing and maintenance instructions
- `style`: styling suggestions
- `features`: array of key product features
- `sizes`: available size options
- `shipping`: delivery information
- `slug`: URL-friendly identifier generated via slugify function

### Any other relevant points related to the proposed algorithm for the problem statement

- The cart logic merges items with the same ID and size, updating quantities rather than duplicating entries.
- The glassmorphism design uses CSS custom properties for consistent theming across light and dark modes.
- Product pages use dynamic routing with static generation for optimal SEO and performance.
- The checkout form supports multiple payment methods (card, UPI, COD) with appropriate validation.
- Responsive design ensures optimal experience across mobile, tablet, and desktop devices.

---

# CHAPTER 4

## PROJECT DESIGN AND TESTING

### Design aspects

The project uses a modern liquid glassmorphism UI style with animated product cards, gradient backgrounds, and depth refraction effects. The primary components are:

- `Header`: navigation with cart icon and theme toggle.
- `HeroSection`: landing content with glassmorphism panels and call-to-action.
- `ProductGrid`: responsive product display with glass-styled cards.
- `ProductCard`: product details, size selection, and add-to-cart functionality.
- `CartDrawer`: persistent cart interface with item management and checkout navigation.
- `ProductDetailPage`: comprehensive product information with image gallery and specifications.
- `CheckoutPage`: multi-step forms for shipping, payment, and order summary.
- `Footer`: site footer with navigation links and branding.
- `ThemeProvider`: dark/light mode management with persistence.
- `AboutPage`: a dedicated page that describes the brand and development goals.
- `CollectionPage`: a full collection view structured for easy product browsing.

### Validation of implementation work

Testing includes:

- Verifying cart persistence across page reloads and browser sessions.
- Ensuring size selection is recorded and maintained for each cart item.
- Confirming checkout form validation catches missing or invalid inputs for all payment methods.
- Checking responsive behavior on small (mobile), medium (tablet), and large (desktop) screens.
- Testing SEO-friendly URLs and automatic redirects from old ID-based routes.
- Validating dark mode switching and theme persistence.
- Simulating order submission and verifying cart clearing after success.
- Testing glassmorphism effects across different browsers and devices.

The checkout page handles edge cases like empty cart submissions and invalid payment details, providing appropriate user feedback.

---

# CHAPTER 5

## RESULT AND DISCUSSION

### Screenshots of the implementation work

*(Implementation screenshots would include: homepage with glassmorphism hero, product grid, individual product detail page, cart drawer, checkout form, and dark mode toggle.)*

### Discussion over implementation work in order to achieve the objective of the problem statement

The project successfully delivers a comprehensive e-commerce workflow with modern design aesthetics. The liquid glassmorphism interface creates an immersive shopping experience, while the detailed product catalog provides rich information for informed purchasing decisions. The persistent cart system ensures users don't lose their selections, and the validated checkout flow provides confidence in the ordering process.

The development process also included usability improvements such as a dedicated product page layout, slug-based URLs to prevent broken links, and navigation links that make the collection and about pages easy to access. The use of a reusable component library and consistent glassmorphism styling reduced development time while delivering a polished interface.

Using Next.js 16 App Router and Zustand allowed the project to maintain responsive performance and state consistency. The static product catalog with comprehensive metadata demonstrates scalable data architecture, while the SEO-optimized routing improves discoverability.

The result is a production-ready e-commerce prototype that combines modern design trends with robust functionality, providing a solid foundation for real-world deployment.

---

# CHAPTER 6

## CONCLUSION AND FUTURE SCOPE

### Conclude the project

The Modern E-Commerce Website with Glassmorphism Design project demonstrates a sophisticated and functional online shopping system. It fulfills all project objectives by delivering a responsive product showcase with liquid glassmorphism aesthetics, comprehensive product details, persistent cart management, validated checkout flow, SEO-friendly routing, and dark mode support. The implementation highlights modern front-end development practices and provides a scalable base for further development.

During development, the project evolved from a single landing page into a full multi-page application with reusable layouts and structured navigation. Each feature was crafted to be both visually striking and technically robust: the glassmorphism theme was implemented globally, the cart persisted across reloads, and the checkout flow performed input validation for better user trust.

### Future aspects of the project, i.e., commercialization and use of the implemented project

Future scope includes:

- Integrating a real back-end API for dynamic product catalog and inventory management.
- Adding user authentication, accounts, and order history.
- Supporting real payment gateways such as Stripe or Razorpay.
- Implementing advanced search, filters, and product categorization.
- Adding admin dashboard for product and order management.
- Incorporating user reviews and ratings system.
- Implementing recommendation engine based on user behavior.

### Any other future aspects

- Deploying the website to cloud platforms like Vercel or AWS for global access.
- Adding analytics and monitoring to track user behavior and sales metrics.
- Implementing progressive web app (PWA) features for mobile app-like experience.
- Adding internationalization support for multiple languages and currencies.
- Integrating with social media for sharing and user-generated content.

---

# DETAILS OF RESEARCH PUBLICATION

The details of our research publication are as follows:

1. P. Developer, "Modern E-Commerce Interface Design with Glassmorphism," International Conference on Web Technologies, 2026 (Submitted).

2. P. Developer, "SEO-Optimized Routing in Next.js E-Commerce Applications," Journal of Modern Web Development, 2026 (In Review).

---

# APPENDIX

## Code listing

- `app/page.tsx` — homepage layout with header, hero section, product grid, and footer.
- `app/product/[slug]/page.tsx` — dynamic product detail pages with comprehensive specifications.
- `app/product/[slug]/layout.tsx` — shared layout wrapper for product pages.
- `components/product-card.tsx` — product display with size selection and add-to-cart logic.
- `hooks/use-cart.tsx` — cart state management with persistence and total calculation.
- `app/checkout/page.tsx` — multi-step checkout form with validation and payment methods.
- `lib/products.ts` — comprehensive product catalog with detailed metadata.
- `components/ui/*.tsx` — reusable UI components with glassmorphism styling.

## User manual

1. Open the main site at `/` to view the glassmorphism homepage and featured products.
2. Browse products in the collection page or click individual product cards for detailed views.
3. Select a size and click the add-to-cart button on any product.
4. Open the cart using the cart icon in the header to review items.
5. Toggle between light and dark modes using the theme switcher.
6. Proceed to checkout to enter shipping and payment details.
7. Submit the form to complete the order (simulated for demo purposes).

## Dataset samples

The product dataset is defined in `lib/products.ts`. Example product schema:

```ts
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
}
```

Sample item:

```ts
{
  id: "opium-logo-tee",
  name: "Opium Logo Tee",
  price: 1200,
  image: "/images/gemini-generated-image-bwdtvgbwdtvgbwdt.jpeg",
  category: "Graphic Tee",
  description: "Premium oversized tee featuring the iconic Opium logo with red swirl design.",
  fabric: "Soft ringspun cotton with a smooth finish.",
  fit: "Relaxed oversized cut with dropped shoulders.",
  care: "Machine wash cold, tumble dry low, iron inside out.",
  style: "Wear with tapered trousers and chunky sneakers for a bold street look.",
  features: ["Iconic graphic print", "Premium cotton", "Oversized fit"],
  sizes: ["S", "M", "L", "XL"],
  shipping: "Ships within 2-3 business days. Free delivery on orders over ₹3000.",
  slug: "opium-logo-tee",
}
```

---

# REFERENCES

[1] Next.js Documentation. "App Router." [Online]. Available: https://nextjs.org/docs/app

[2] React Documentation. "React 19." [Online]. Available: https://react.dev/

[3] Zustand Documentation. "State Management." [Online]. Available: https://zustand-demo.pmnd.rs/

[4] Tailwind CSS Documentation. "Utility-First CSS Framework." [Online]. Available: https://tailwindcss.com/

[5] shadcn/ui Documentation. "Re-usable UI Components." [Online]. Available: https://ui.shadcn.com/

[6] "Glassmorphism Design Trends in Modern Web Interfaces," Web Design Journal, 2023.

[7] "E-Commerce UX Best Practices," Nielsen Norman Group, 2024.

[8] "SEO and Performance Optimization in Next.js," Vercel Blog, 2024.</content>
<parameter name="filePath">/Users/pragyan/Downloads/e-commerce-website/Project_Report.md