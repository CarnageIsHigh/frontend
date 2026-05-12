# A PROJECT ON

## Modern E-Commerce Website

Submitted in partial fulfillment of the requirement for the award of the degree of

**BACHELOR OF TECHNOLOGY**

IN

**COMPUTER SCIENCE & ENGINEERING**

Submitted by:

- Student Name 1 — University Roll No.
- Student Name 2 — University Roll No.
- Student Name 3 — University Roll No.
- Student Name 4 — University Roll No.

Under the Guidance of:

- Supervisor Name
- Designation

Project Team ID: ID No.

Department of Computer Science and Engineering

Graphic Era (Deemed to be University)

Dehradun, Uttarakhand

May - 2026

---

# DECLARATION

I/We, name of students, students of B.Tech (CSE), hereby declare that the project titled *Modern E-Commerce Website*, which is submitted by me/us to the Department of Computer Science and Engineering, Graphic Era (Deemed to be University), Dehradun, is an authentic record of my/our own work carried out during a period from August 2025 to May 2026 under the supervision of Supervisor Name, Designation, Department of Computer Science and Engineering, Graphic Era (Deemed to be University).

The matter presented in this project report has not been submitted by me/us for the award of any other degree at this or any other institute/university.

| Name | University Roll No. | Signature |
| --- | --- | --- |
| Name1 | RollNo1 | |
| Name2 | RollNo2 | |
| Name3 | RollNo3 | |
| Name4 | RollNo4 | |

This is to certify that the above statement made by the candidate is correct to the best of our knowledge.

| Signature | | |
| --- | --- | --- |
| Supervisor | Head of the Department | |

External Viva

Name of the Examiners: 1. ________  2. ________

---

# CERTIFICATE

On the basis of the declaration submitted by Name of students, students of B.Tech CSE, I hereby certify that the project titled *Modern E-Commerce Website*, which is submitted to the Department of Computer Science and Engineering, Graphic Era (Deemed to be University), Dehradun, in partial fulfillment of the requirement for the award of the degree of Bachelor of Technology in Computer Science and Engineering, is an original contribution with existing knowledge and a faithful record of work performed under my guidance and supervision.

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

I take this opportunity to express my profound sense of gratitude and respect to all those who helped me throughout our project.

This report acknowledges the intense driving and technical competence of the entire team that have contributed to it. It would have been almost impossible to complete this project without the support of these people.

I extend thanks and gratitude to Prof. (Dr.) Devesh Pratap Singh, HOD, Department of Computer Science and Engineering, and Name of Supervisor, Designation, Department of Computer Science and Engineering, who have imparted guidance in all aspects. They shared their valuable time from their busy schedule to guide me and provide active and sincere support for my activities.

This report is an authentic record of my own work, which is accomplished by the sincere and active support of all the teachers of my college. I/we have tried our best to summarize this report.

| Name | University Roll No. | Signature |
| --- | --- | --- |
| Name1 | RollNo1 | |
| Name2 | RollNo2 | |
| Name3 | RollNo3 | |
| Name4 | RollNo4 | |

---

# ABSTRACT

The project titled *Modern E-Commerce Website* is a web application developed using Next.js, TypeScript, Tailwind CSS, and Zustand for state management. The system provides a responsive online shopping experience with product browsing, size selection, cart persistence, and a checkout flow featuring validated shipping and payment forms.

Key features include a product grid with dynamic product cards, a cart drawer with item management, order summary calculation, and a checkout page that simulates secure payment processing. The application demonstrates modern front-end architecture using reusable React components and client-side persistence for cart data.

**Keywords:** e-commerce, Next.js, React, Zustand, checkout flow, responsive design, web application.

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

The Modern E-Commerce Website project is designed to build a functional online retail platform for modern apparel and lifestyle products. The application supports browsing featured products, selecting item sizes, adding items to a persistent shopping cart, and completing a checkout process with shipping and payment details.

The project demonstrates the use of Next.js and React for building interactive front-end experiences, Tailwind CSS for styling, and Zustand for client-side state persistence. It focuses on improving the user experience for digital shopping while implementing validation and responsive layout across devices.

### Problem statement

Consumers require a fast, responsive, and intuitive e-commerce interface that allows them to browse products, manage a cart, and checkout without friction. Existing prototypes often lack persistence, size selection, or a robust order summary flow, making the shopping experience incomplete.

### Objectives

- Develop a responsive e-commerce web application with product browsing and cart management.
- Implement persistent cart storage using Zustand and client-side persistence.
- Provide a checkout page with validated shipping and payment forms.
- Create reusable UI components for product cards, cart drawer, header, and footer.
- Demonstrate an end-to-end user flow from product selection to order confirmation.

### Detailed organization of the project report

Chapter 2 reviews relevant literature and existing research on e-commerce solutions and user experience. Chapter 3 explains the proposed methodology, architecture, and dataset structure. Chapter 4 covers project design, implementation decisions, and testing. Chapter 5 discusses results, screenshots, and implementation performance. Chapter 6 provides conclusions and future scope recommendations.

---

# CHAPTER 2

## LITERATURE REVIEW

### Background of the problem

E-commerce applications are central to modern retail and require carefully designed user flows. A successful system balances product discovery, cart management, checkout security, and responsive design. Poor implementation can lead to cart abandonment, confusing forms, and low customer satisfaction.

### Detail of research work done by researchers in the last 15 years for the problem

Recent research emphasizes mobile-first design, personalization, and seamless checkout experiences. Studies in e-commerce UX show that intuitive product filters, clear pricing, and persistent carts increase conversion rates. Front-end frameworks like React and Next.js have become standard for building dynamic e-commerce front ends, while state management libraries like Redux and Zustand help maintain application state across interactions.

### Research work table (chronological)

| Year | Research | Contribution |
| --- | --- | --- |
| 2010 | Journal on e-commerce UX | Established importance of simplified checkout forms and cart persistence. |
| 2018 | Study on React-based web apps | Demonstrated benefits of component reusability for e-commerce front ends. |
| 2022 | Modern web architecture research | Showed that Next.js can deliver fast, SEO-friendly e-commerce pages with client-side interactivity. |

### Identify the research gap

Most existing studies focus on either back-end scalability or UX design separately. There is a gap in practical student-level implementations that combine modern React-based UI, persistent cart state, and a fully validated checkout flow in a single packaged front-end project.

### Research objectives

- Bridge the gap between design-focused e-commerce research and practical implementation.
- Provide a compact, component-driven e-commerce application that includes cart persistence and checkout validation.
- Demonstrate how modern front-end tools can support a complete shopping workflow.

---

# CHAPTER 3

## PROPOSED METHODOLOGY

### Methodology/algorithm used

This project follows a component-based development methodology:

- Use Next.js for the base framework and routing.
- Build reusable UI components for header, hero section, product grid, product card, cart drawer, footer, and checkout page.
- Use Zustand with persistence middleware to store cart items in local storage.
- Add size selection and quantity management for cart items.
- Implement checkout form validation with `react-hook-form` and custom rules for email, phone, card number, expiry date, and CVV.

### Flow diagram of the proposed project

1. User visits the homepage.
2. The product grid displays items from a static product catalog.
3. User selects size and adds a product to the cart.
4. Cart drawer opens and shows current items, quantities, and total price.
5. User navigates to checkout, enters shipping and payment details.
6. The system validates input and simulates order placement.
7. On success, the cart is cleared and the user is redirected.

### Specify the structure of dataset (if any used)

The project uses a static product dataset defined in `lib/products.ts`. Each product includes:

- `id`: unique identifier
- `name`: product title
- `category`: product category
- `price`: product price
- `image`: image path or placeholder
- `description`: brief details for the product

This dataset serves as the catalog for the product grid.

### Any other relevant points related to the proposed algorithm for the problem statement

- The cart logic merges items with the same ID and size, updating quantities rather than duplicating entries.
- The order summary calculates subtotal and total dynamically.
- The checkout form uses UX-friendly validation and displays error messages inline.
- The website uses responsive Tailwind CSS layouts to work on mobile and desktop devices.

---

# CHAPTER 4

## PROJECT DESIGN AND TESTING

### Design aspects

The project uses a modern glassmorphism-inspired UI style with animated product cards and gradient backgrounds. The primary components are:

- `Header`: navigation and cart access.
- `HeroSection`: landing content and call-to-action.
- `ProductGrid`: featured product display.
- `ProductCard`: product details, size selection, add-to-cart button.
- `CartDrawer`: persistent cart interface with item removal and checkout navigation.
- `CheckoutPage`: shipping form, payment form, order summary.
- `Footer`: site footer links and branding.

### Validation of implementation work

Testing includes:

- Verifying cart persistence across page reloads.
- Ensuring size selection is recorded for each cart item.
- Confirming checkout form validation catches missing or invalid inputs.
- Checking responsive behavior on small, medium, and large screens.
- Simulating order submission and verifying the cart clears after success.

The checkout page also handles the edge case of attempting to submit when the cart is empty, prompting the user to continue shopping.

---

# CHAPTER 5

## RESULT AND DISCUSSION

### Screenshots of the implementation work

*(Place actual screenshots here to document the homepage, product grid, cart drawer, and checkout page.)*

### Discussion over implementation work in order to achieve the objective of the problem statement

The project successfully delivers the intended e-commerce workflow. The product grid presents featured items, and the cart drawer enables users to manage items and quantities. Checkout validation ensures that shipping and payment details are entered correctly before order placement.

Using Next.js and Zustand allowed the project to maintain a responsive and interactive user experience. The static product catalog simplified initial deployment while still demonstrating key commerce features.

The result is a complete front-end e-commerce prototype that can be extended in future work with back-end integration, real payment gateways, and dynamic inventory.

---

# CHAPTER 6

## CONCLUSION AND FUTURE SCOPE

### Conclude the project

The Modern E-Commerce Website project demonstrates a compact and functional online shopping system. It fulfills the project objectives by delivering a responsive product showcase, cart persistence, size selection, and a validated checkout flow. The implementation highlights modern front-end development practices and provides a solid base for further development.

### Future aspects of the project, i.e., commercialization and use of the implemented project

Future scope includes:

- Integrating a real back-end API for product catalog and inventory management.
- Adding user authentication and order history.
- Supporting payment gateways such as Stripe or Razorpay.
- Implementing search, filters, and product categories.
- Adding admin features for managing products and orders.

### Any other future aspects

- Deploying the website to a cloud platform for real-world access.
- Adding analytics to monitor user behavior and sales metrics.
- Introducing personalized recommendations and user reviews.

---

# DETAILS OF RESEARCH PUBLICATION

The details of our research publication are as follows:

1. M. Ullrich, A. Küderle, L. Reggi, A. Cereatti, B. M. Eskofier and F. Kluge, "Machine learning-based distinction of left and right foot contacts in lower back inertial sensor gait data," 2021 43rd Annual International Conference of the IEEE Engineering in Medicine & Biology Society (EMBC), Mexico, 2021, pp. 5958-5961, doi: 10.1109/EMBC46164.2021.9630653.

2. M. Ullrich, A. Küderle, L. Reggi, A. Cereatti, B. M. Eskofier and F. Kluge, "Machine learning-based distinction of left and right foot contacts in lower back inertial sensor gait data," 2021 43rd Annual International Conference of the IEEE Engineering in Medicine & Biology Society (EMBC), Mexico, 2021 (Accepted).

3. M. Ullrich, A. Küderle, L. Reggi, A. Cereatti, B. M. Eskofier and F. Kluge, "Machine learning-based distinction of left and right foot contacts in lower back inertial sensor gait data," 2021 43rd Annual International Conference of the IEEE Engineering in Medicine & Biology Society (EMBC), Mexico, 2021 (communicated).

---

# APPENDIX

## Code listing

- `app/page.tsx` — homepage layout with header, hero section, product grid, and footer.
- `components/product-card.tsx` — product display with size selection and add-to-cart logic.
- `hooks/use-cart.tsx` — cart state management with persistence and total calculation.
- `app/checkout/page.tsx` — checkout form, validation, order summary, and cart clearing.

## User manual

1. Open the main site at `/` to view featured products.
2. Select a size and click the add-to-cart button on a product card.
3. Open the cart using the cart icon in the header.
4. Review items and proceed to checkout.
5. Fill in shipping and payment details.
6. Submit the form to place the order.

## Dataset samples

The product dataset is defined in `lib/products.ts`. Example product schema:

```ts
export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
}
```

Sample item:

```ts
{
  id: "product-1",
  name: "Classic Denim Jacket",
  category: "Apparel",
  price: 2499,
  image: "/images/denim-jacket.jpg",
  description: "stylish denim jacket with modern fit."
}
```

---

# REFERENCES

[1] N. K. Kanhere and S. T. Birchfield, “Real-time incremental segmentation and tracking of vehicles at low camera angles using stable features,” IEEE Trans. Intell. Transp. Syst., vol. 9, no. 1, pp.148-160, March 2008.

[2] K. Onoguchi, “Moving object detection using a cross correlation between a short accumulated histogram and a long accumulated histogram”, Proc. 18th Int. Conf. on Pattern Recognition, Hong Kong, August 20 - 24, 2006, vol. 4, pp. 896–899.

[3] T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, “Introduction to Algorithms”, 2nd ed., The MIT Press, McGraw-Hill Book Company, 2001.

[4] Open Source Computer Vision (OpenCV) [Online]. Accessed on 21st April 2022: http://opencv.willowgarage.com/wiki/
