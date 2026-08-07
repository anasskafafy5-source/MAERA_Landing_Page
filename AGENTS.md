# AGENTS.md

## Project Overview

This project is a premium landing page for a fictional luxury perfume brand called **MAÉRA**.

The website must feel like a real client project, not a generic portfolio demo. Every design and development decision should support the brand identity, storytelling, product presentation, and premium user experience.

MAÉRA is a modern luxury fragrance house focused on memories, emotions, natural ingredients, and timeless moments.

### Brand Name

**MAÉRA**

### Brand Category

Luxury unisex perfume brand.

### Brand Personality

- Elegant
- Minimal
- Timeless
- Calm
- Emotional
- Artistic
- Refined
- Premium without being excessive

### Core Brand Idea

MAÉRA does not only sell perfume. It transforms meaningful moments, memories, places, and emotions into fragrances.

Suggested brand message:

> Some memories fade. Others return with a single scent.

Possible tagline:

> Where Memories Become Fragrance.

---

## Main Project Goal

Build a visually refined, production-quality landing page that:

- Introduces MAÉRA as a believable luxury perfume brand.
- Tells the brand story through scroll-based storytelling.
- Presents the fragrance ingredients as part of a visual journey.
- Highlights one featured fragrance through a cinematic product section.
- Displays the full fragrance collection clearly.
- Gives visitors a working contact form and real contact information layout.
- Demonstrates strong frontend development, responsive design, accessibility, performance, and subtle motion.

The page should feel like a luxury editorial website rather than a typical SaaS landing page.

---

## Technology Stack

The project uses:

- Next.js
- React
- Tailwind CSS
- Motion for React
- App Router
- JavaScript or TypeScript according to the existing project setup

Use the Motion package with:

```js
import { motion } from "motion/react";
```

Do not use Framer Motion legacy imports.

---

## Existing Project Structure

The project uses a `/src` directory.

Expected structure:

```text
project-root/
├── data/
│   ├── products.js
│   ├── story.js
│   ├── ingredients.js
│   └── navigation.js
│
├── public/
│   └── images/
│
└── src/
    ├── app/
    │   ├── layout.*
    │   ├── page.*
    │   └── globals.css
    │
    └── components/
        ├── navbar/
        ├── hero/
        ├── brand-story/
        ├── ingredient-journey/
        ├── featured-product/
        ├── products/
        ├── contact/
        ├── footer/
        └── shared/
```

Each main website section must have its own folder inside `src/components`.

Example:

```text
src/components/hero/
├── Hero.jsx
├── HeroContent.jsx
├── HeroVisual.jsx
└── index.js
```

Keep section-related files inside the section folder.

Reusable elements that are not tied to one section should go inside:

```text
src/components/shared/
```

All static website data must be stored in the root-level `data` directory, outside `src`.

Use:

```text
data/
```

Do not create `src/data`.

Possible root data files:

```text
data/products.js
data/story.js
data/ingredients.js
data/navigation.js
data/contact.js
```

Section components should import their content from the root `data` directory instead of embedding large content arrays directly inside components.

Possible shared components:

- Container
- SectionHeading
- Button
- ImageReveal
- MotionWrapper
- Logo
- DecorativeText
- ProductImage
- ContactField

Do not create one very large component for the entire page.

---

## Global Styling Rules

The project already contains color variables inside `globals.css`.

Use the existing CSS variables rather than hardcoding repeated color values throughout components.

Before adding new colors:

1. Check `globals.css`.
2. Reuse existing variables when possible.
3. Add a new semantic variable only when necessary.
4. Keep naming clear and reusable.

Suggested semantic variables may include:

```css
--background;
--background-secondary;
--foreground;
--muted-foreground;
--surface;
--border;
--accent;
--accent-soft;
--champagne;
--rose-muted;
```

The visual palette should remain close to:

```text
Primary Background: #FAF7F2
Secondary Background: #F2ECE5
Main Text: #2B2724
Muted Text: #7C746C
Border: #DDD5CC
Accent / Champagne: #CDB79E
Warm White: #FCFAF7
Soft Beige: #E8DED2
Muted Rose: #CFAFA8
```

These values describe the visual direction. Prefer the variables already defined in `globals.css`.

Avoid:

- Bright gold
- Strong gradients
- Neon colors
- Heavy glassmorphism
- Excessive blur
- Dark SaaS-like styling
- Strong shadows

---

## Typography

The website should combine:

- An elegant serif font for large headings.
- A clean sans-serif font for body text and interface elements.

Suggested combinations:

- Cormorant Garamond + Manrope
- DM Serif Display + Inter
- Playfair Display + Manrope

Typography should feel editorial and premium.

Use:

- Large headings
- Short paragraphs
- Generous line height
- Controlled text widths
- Clear hierarchy
- Wide spacing where appropriate

Avoid long dense paragraphs.

---

## Layout Direction

The website must feel spacious.

Use:

- Generous vertical padding
- Large whitespace areas
- Wide desktop layouts
- Controlled max-width containers
- Strong image composition
- Minimal borders
- Very subtle shadows only when necessary

Luxury should come from spacing, typography, imagery, and composition rather than decoration.

Mobile layouts must remain intentional and not look like a compressed desktop design.

---

## Final Page Sections

The page order is:

```text
Navbar
Hero
Brand Story
Ingredient Journey
Featured Product
Products Collection
Contact Us
Footer
```

Do not add testimonials, pricing, FAQ, or generic CTA sections unless explicitly requested later.

The Contact section acts as the final conversion point.

---

# Section Requirements

## 1. Navbar

The navbar should be minimal and elegant.

Possible content:

- MAÉRA logo
- Story
- Ingredients
- Collection
- Contact

Desktop:

- Clean horizontal navigation
- Transparent or light background
- Subtle border or backdrop only after scrolling if needed

Mobile:

- Simple menu button
- Elegant full-screen or side drawer
- Smooth open and close animation
- Accessible focus behavior
- Body scroll should be disabled while the menu is open

Keep the navbar visually quiet.

---

## 2. Hero

The Hero must be simple, spacious, and visually strong.

Suggested content:

- MAÉRA wordmark
- Large editorial heading
- Short supporting paragraph
- One primary action
- One large perfume bottle visual

Possible heading:

> Crafted to Leave a Memory.

Possible supporting line:

> A fragrance house inspired by moments worth remembering.

Possible action:

> Discover the Collection

### Hero Motion

Use only subtle entrance animation:

- Perfume bottle fades in and scales from approximately `0.95` to `1`
- Heading reveals upward with low movement
- Supporting text and button fade in
- Optional very subtle floating movement for the bottle
- Optional small mouse parallax on desktop only
- Hero content may fade or scale slightly as the user scrolls down

Avoid:

- Strong bounce
- Fast movement
- Constant large floating
- Too many animated elements
- Excessive particles

The hero should feel calm and premium.

---

## 3. Brand Story

This is one of the most important sections.

It should use a sticky scroll storytelling experience.

Suggested concept:

- Text remains sticky on one side.
- Related editorial images transition on the other side.
- Images may enter from alternating directions.
- Story content progresses through multiple chapters.
- Background shades may change slightly between chapters.

Possible story structure:

### Chapter One — A Memory

A scent brings back a forgotten moment.

### Chapter Two — The Search

The founder searches for ingredients that can preserve that emotion.

### Chapter Three — MAÉRA

The first fragrance is created, and the collection begins.

The section should feel like turning pages in a luxury magazine.

### Brand Story Motion

Use:

- Sticky positioning
- Scroll progress
- Image reveal masks
- Opacity transitions
- Small horizontal translation
- Controlled scale
- Smooth chapter transitions

Do not make images move excessively across the screen.

All motion must support the story.

---

## 4. Ingredient Journey

This section should continue the storytelling.

Do not use generic feature cards with icons.

Present each ingredient as part of a journey.

Possible ingredients:

- Rose
- Vanilla
- Amber
- Sandalwood
- Bergamot
- Cedarwood

Possible layout:

- Large ingredient images
- Short emotional descriptions
- Alternating image and text layouts
- Full-width or editorial compositions
- Each ingredient can reveal while scrolling

The content should explain how natural elements become fragrance memories.

### Ingredient Motion

Use:

- Image mask reveals
- Gentle fade
- Small scale changes
- Alternating left and right entrance
- Sticky text only if it improves the narrative
- Subtle background changes

Avoid repeating the exact Brand Story animation pattern.

---

## 5. Featured Product

This section should feel cinematic and act as the main visual highlight.

Suggested featured fragrance:

**Velvet Hour**

Concept:

The moment between sunset and night.

Suggested notes:

- Rose
- Vanilla
- Amber

Suggested mood:

- Warm
- Romantic
- Smooth
- Intimate

Possible copy:

> Between the final light of day and the first silence of night, there is an hour that belongs only to you.

### Featured Product Layout

Use:

- Large product bottle
- Short product story
- Fragrance notes
- Mood or occasion
- Price
- Discover or View Product action

### Featured Product Motion

As the user scrolls:

- Bottle enters from one side
- Text enters from the opposite side
- Decorative ingredients may reveal around the bottle
- Product details appear progressively
- Bottle may scale slightly
- Background may shift toward a muted rose or champagne tone

The animation should feel like a perfume advertisement.

Do not turn the section into a complex 3D experience unless explicitly requested.

---

## 6. Products Collection

This section presents the full perfume collection clearly.

Suggested number of products:

6 products.

Suggested collection:

1. First Light
2. Velvet Hour
3. Cedar Silence
4. After Rain
5. Distant Coast
6. Midnight Ember

Each product should have:

- Product image
- Name
- Short scent category
- Main notes
- Price
- Optional view details action

Suggested presentation:

- Tall product cards
- Editorial spacing
- Large images
- Minimal text
- Alternating scroll entrance from left and right
- Responsive grid or horizontal layout where appropriate

The cards should look premium, not like a generic e-commerce template.

### Product Motion

Use:

- Alternating small x-offset entrance
- Opacity reveal
- Slight image scale on hover
- Very subtle label movement
- Staggered reveal

Keep the entrance distance small.

Avoid overly dramatic sliding.

---

## 7. Contact Us

The contact section should be functional and simple.

Suggested layout:

Desktop:

- Contact information on one side
- Contact form on the other side

Mobile:

- Information first
- Form below

Suggested information:

- Email
- Phone
- Address
- Working hours
- Instagram
- Facebook or another relevant social platform

Suggested form fields:

- Full Name
- Email
- Subject
- Message
- Send Message button

The form should include:

- Client-side validation
- Loading state
- Success feedback
- Error feedback
- Accessible labels
- Keyboard support

The contact form may later be connected to:

- Resend
- EmailJS
- Another email service

Do not expose private keys in client-side code.

### Contact Motion

Use only:

- Fade in
- Small upward reveal
- Optional stagger for fields

Keep this section calm.

---

## 8. Footer

The footer should be minimal.

Suggested content:

- MAÉRA logo
- Navigation links
- Social links
- Copyright
- Small brand phrase

Possible phrase:

> Where Memories Become Fragrance.

Do not overcrowd the footer.

Use little or no animation.

---

# Product Identity

## Brand

MAÉRA

## Category

Luxury unisex fine fragrances.

## Target Audience

Adults approximately 25–45 years old who value:

- Premium design
- Individuality
- Emotional products
- Art
- Travel
- Natural materials
- Minimal luxury

## Brand Voice

The writing style should be:

- Emotional
- Refined
- Short
- Poetic but understandable
- Confident
- Never overly promotional

Avoid generic marketing phrases such as:

- Best perfume ever
- Premium quality guaranteed
- Buy now before it is too late
- Revolutionary fragrance

Use restrained language.

---

# Suggested Product Data

## First Light

Mood:

Fresh, clean, soft.

Notes:

- Bergamot
- Neroli
- White Musk

Visual direction:

Cream, pale yellow, warm morning light.

---

## Velvet Hour

Mood:

Warm, romantic, smooth.

Notes:

- Rose
- Vanilla
- Amber

Visual direction:

Muted rose, champagne, sunset light.

Featured product.

---

## Cedar Silence

Mood:

Woody, calm, grounded.

Notes:

- Cedarwood
- Vetiver
- Sage

Visual direction:

Soft beige, sage green, natural textures.

---

## After Rain

Mood:

Cool, clean, atmospheric.

Notes:

- Green Leaves
- Iris
- Mineral Musk

Visual direction:

Pale blue, light gray, wet natural surfaces.

---

## Distant Coast

Mood:

Airy, fresh, adventurous.

Notes:

- Sea Salt
- Fig
- Driftwood

Visual direction:

Sand, light blue, coastal light.

---

## Midnight Ember

Mood:

Deep, warm, mysterious.

Notes:

- Saffron
- Oud
- Tonka Bean

Visual direction:

Warm brown, bronze, soft dark accents while keeping the website overall light.

---

# Animation Principles

Motion should be:

- Slow
- Intentional
- Refined
- Responsive
- Accessible
- Connected to scroll and storytelling

Use animation for:

- Reveals
- Story progression
- Product focus
- Section transitions
- Small hover feedback

Do not animate every element.

Avoid:

- Bounce-heavy transitions
- Large rotation
- Fast parallax
- Excessive spring effects
- Repeated animation patterns in every section
- Motion that hurts readability
- Long blocking animations

Support reduced motion.

Use `useReducedMotion` from Motion where necessary and provide a simplified experience.

Animations should remain smooth on mobile devices.

---

# Responsive Design

The page must be mobile-first and work correctly on:

- Small mobile screens
- Large mobile screens
- Tablets
- Laptops
- Desktop screens
- Large desktop screens

Important:

- Sticky sections may need a simplified mobile version.
- Do not force desktop sticky behavior onto small screens.
- Large headings must use responsive sizes.
- Images must preserve visual priority without causing overflow.
- Product cards should remain readable.
- Contact fields must be easy to tap.
- Navigation must remain accessible.

---

# Accessibility

Follow basic accessibility standards.

Requirements:

- Semantic HTML
- Correct heading hierarchy
- Descriptive image alt text
- Visible focus states
- Keyboard-accessible navigation
- Accessible menu behavior
- Proper form labels
- Error messages connected to fields
- Sufficient color contrast
- Reduced-motion support
- Buttons must be buttons
- Links must be links

Do not rely only on color to communicate information.

---

# Performance

The final website should remain fast despite large visual assets.

Use:

- `next/image`
- Correct `sizes`
- Optimized image formats
- Lazy loading where appropriate
- Priority only for critical hero imagery
- Minimal client components
- Dynamic imports only when useful
- Reusable motion variants
- Avoid unnecessary React state
- Avoid large animation libraries beyond Motion

Do not make the entire page a client component.

Only use `"use client"` where interaction or Motion requires it.

---

# SEO

Use suitable metadata for a real perfume brand.

Suggested title:

```text
MAÉRA — Luxury Fragrances Inspired by Memory
```

Suggested description:

```text
Discover MAÉRA, a luxury fragrance house creating timeless unisex perfumes inspired by memories, natural ingredients, and meaningful moments.
```

Use semantic section structure and meaningful copy.

---

# Coding Standards

- Keep components small and focused.
- Use clear component and variable names.
- Avoid duplicated animation variants.
- Extract repeated data into arrays or root-level data files.
- Keep product, story, ingredient, navigation, and contact data separate from presentation.
- Store static content inside the root-level `data` directory, never inside `src/data`.
- Prefer composition over very large conditional components.
- Do not over-engineer.
- Do not add packages without a clear reason.
- Follow the existing code style.
- Preserve the current project setup.
- Do not rewrite unrelated files.
- Do not hardcode repeated values when a reusable variable or data object is appropriate.

---

# Suggested Data Structure

All project data must be stored in the root-level `data` directory.

Product data should be stored in:

```text
data/products.js
```

or, if the project uses TypeScript:

```text
data/products.ts
```

Do not place data files inside `src`.

Other suggested files:

```text
data/story.js
data/ingredients.js
data/navigation.js
data/contact.js
```

Keep content and presentation separate. Components inside `src/components` should import data from the root-level `data` directory.

Example:

```js
export const products = [
  {
    id: "first-light",
    name: "First Light",
    category: "Fresh Floral",
    notes: ["Bergamot", "Neroli", "White Musk"],
    mood: ["Fresh", "Clean", "Soft"],
    price: 120,
    image: "/images/products/first-light.webp",
    featured: false,
  },
];
```

Story chapter data may also be stored separately.

---

# Image Direction

Images must feel like part of one real brand.

Use:

- Soft natural light
- Pale backgrounds
- Editorial composition
- Consistent bottle design
- Natural textures
- Gentle shadows
- Warm neutral tones
- High-resolution product photography

Avoid:

- Random product bottle styles
- Inconsistent labels
- Low-quality stock photography
- Dark cyberpunk visuals
- Loud commercial backgrounds
- Images with visible unrelated brand logos

All product images should look like they belong to the same collection.

---

# Important Design Rule

This project must not look like AKS.

AKS is:

- Dark
- Technical
- SaaS-oriented
- Card-heavy
- Strongly animated
- Blue and purple

MAÉRA should be:

- Light
- Editorial
- Product-led
- Image-focused
- Emotionally driven
- Calmly animated
- Neutral and warm

---

# Final Experience

The website should make visitors feel that MAÉRA is a real luxury fragrance house.

The ideal visitor journey is:

1. Notice the product and brand mood.
2. Become emotionally interested in the story.
3. Understand the ingredients and craftsmanship.
4. Focus on the featured fragrance.
5. Explore the full collection.
6. Contact the brand.

Every section must support this journey.
