<div align="center">
  <img src="./public/logo.png" alt="MAÉRA logo" width="110" />

  # MAÉRA — Luxury Fragrances Inspired by Memory

  **A cinematic, editorial landing page for a fictional luxury fragrance house.**

  _Where memories become fragrance._

  <br />

  [![View Live Demo](https://img.shields.io/badge/🌐_VIEW_LIVE_DEMO-maera--landing--page.vercel.app-CDB79E?style=for-the-badge&labelColor=2B2724)](https://maera-landing-page.vercel.app/)

  <br />

  ![MAÉRA luxury fragrance landing page](./public/hero_section.png)

  <br />

  ![Next.js](https://img.shields.io/badge/Next.js_16-2B2724?style=flat-square&logo=nextdotjs&logoColor=white)
  ![React](https://img.shields.io/badge/React_19-CFAFA8?style=flat-square&logo=react&logoColor=2B2724)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-CDB79E?style=flat-square&logo=tailwindcss&logoColor=2B2724)
  ![Motion](https://img.shields.io/badge/Motion-FAF7F2?style=flat-square&logo=framer&logoColor=2B2724)
  ![Resend](https://img.shields.io/badge/Resend-7C746C?style=flat-square&logo=resend&logoColor=white)
  ![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-2B2724?style=flat-square&logo=vercel&logoColor=white)
</div>

---

## 🌸 The Brand

**MAÉRA** is a fictional luxury unisex fragrance house built around memories, emotions, natural ingredients, and timeless moments.

The brand does not simply present perfume as a product. It imagines fragrance as a way to preserve meaningful places, feelings, and moments:

> Some memories fade. Others return with a single scent.

Its identity is elegant, calm, artistic, and premium without becoming excessive. Warm neutrals, editorial typography, natural photography, and generous whitespace create the feeling of a modern European perfume maison.

---

## 🎯 The Goal

This landing page was designed to make MAÉRA feel like a believable luxury brand rather than a generic portfolio concept.

The experience guides visitors through a deliberate emotional journey:

1. **Notice** the product and visual atmosphere.
2. **Connect** with the story behind the fragrance house.
3. **Discover** the natural ingredients and craftsmanship.
4. **Explore** four distinct fragrance expressions.
5. **Contact** the maison through a real, functional form.

The result combines visual storytelling with production-focused frontend development, responsive design, accessibility, performance, and secure email delivery.

---

## ✨ Motion & Storytelling

Animation is used to support the brand narrative—not to distract from it.

- **Hero:** the fragrance image enters first, followed by a restrained staggered text reveal.
- **Brand Story:** a desktop sticky-scroll composition progresses through three chapters while an organic branch grows through the center.
- **Ingredient Journey:** Rose and Cedarwood use quieter editorial reveals, giving the page a visual breath after the Story section.
- **Collection:** four fragrances appear in a staggered lookbook layout with subtle directional entrances and gentle image hover scaling.
- **Contact:** information and form content fade upward softly to create a calm final conversion point.
- **Reduced Motion:** major movement and decorative scaling are removed when `prefers-reduced-motion` is enabled.

There is no scroll hijacking, forced snapping, dramatic spring motion, or excessive continuous animation.

---

## 🪞 Page Experience

| Section | Experience |
| --- | --- |
| **Navigation** | Responsive luxury navbar with an accessible mobile drawer and focus management |
| **Hero** | Cinematic campaign image, editorial copy, and collection/story actions |
| **Brand Story** | Sticky three-chapter narrative with an organic scroll-progress branch |
| **Ingredients** | Spacious alternating compositions featuring Rose and Cedarwood |
| **Collection** | Four-product editorial lookbook without e-commerce clutter |
| **Contact** | Validated contact form connected securely to Resend |
| **Footer** | Minimal brand close with navigation, social, and contact links |

---

## 🧰 Technologies

| Technology | Purpose |
| --- | --- |
| **Next.js 16** | App Router, server rendering, optimized images, metadata, and API routes |
| **React 19** | Component composition and interactive form state |
| **Tailwind CSS 4** | Responsive layouts and token-driven styling |
| **Motion for React** | Entrance animation, viewport reveals, and scroll-linked storytelling |
| **Resend** | Secure server-side contact email delivery |
| **Next/Image** | Responsive image optimization and layout-shift prevention |
| **Next/Font** | Optimized loading for the editorial Lora typeface |
| **ESLint** | Code quality and Next.js best-practice checks |
| **Vercel** | Production deployment and environment configuration |

---

## 🗂️ Project Structure

```text
perfume_landing_page/
├── data/
│   ├── contact.js              # Display content and shared validation limits
│   ├── footer.js               # Footer phrase and external links
│   ├── hero.js                 # Hero copy, image, and actions
│   ├── ingredients.js          # Rose and Cedarwood content
│   ├── navigation.js           # Shared page navigation anchors
│   ├── products.js             # Four-fragrance collection data
│   └── story.js                # Three brand-story chapters
│
├── public/
│   ├── hero_section.png
│   ├── Ingredient_one.png
│   ├── Ingredient_two.png
│   ├── logo.png
│   ├── our_story_chapter_*.png
│   └── product_*.png
│
├── src/
│   ├── app/
│   │   ├── api/contact/route.js # Server-only Resend endpoint
│   │   ├── globals.css          # Brand tokens and global styles
│   │   ├── layout.js            # Root layout, navigation, and SEO metadata
│   │   └── page.js              # Landing-page section composition
│   │
│   └── components/
│       ├── Navigation/           # Desktop navigation and mobile drawer
│       ├── Hero_Section/         # Cinematic hero
│       ├── story_section/        # Sticky story and organic timeline
│       ├── ingredient_section/   # Editorial ingredient journey
│       ├── collection/           # Fragrance lookbook
│       ├── contact/              # Contact information and validated form
│       ├── footer/               # Minimal site footer
│       └── ui/                   # Reusable Logo and CTA components
│
├── .env.local                    # Local secrets — ignored by Git
├── AGENTS.md                     # Project development conventions
├── PROJECT_BRIEF.md              # Brand and creative direction
├── package.json
└── README.md
```

Static content lives in the root-level `data/` directory, while each page section owns a focused component folder inside `src/components/`.

---

## 🎨 Design System

The visual system is driven by semantic CSS variables in `src/app/globals.css`:

- Warm ivory and soft beige backgrounds
- Deep warm-brown typography
- Muted champagne and rose accents
- Thin neutral borders
- Elegant serif headings
- Spacious responsive containers

Repeated colors are referenced through Tailwind theme tokens rather than hardcoded throughout components.

---

## ♿ Accessibility & Performance

- Semantic page sections and heading hierarchy
- Descriptive image alternative text
- Keyboard-accessible navigation and mobile focus trapping
- Visible focus states
- Accessible field labels and associated inline errors
- `aria-live` form status feedback
- Reduced-motion support
- Optimized responsive images with appropriate `sizes`
- Lazy loading for below-the-fold imagery
- Client components limited to interaction and animation
- Server-side secrets kept outside the browser bundle

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure contact email delivery

Create `.env.local` in the project root:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_recipient_email
```

Never expose the API key through a `NEXT_PUBLIC_` variable. Resend is used only inside the server route.

### 3. Start development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Validate production output

```bash
npm run lint
npm run build
npm run start
```

---

## ✉️ Contact Form Flow

```text
Visitor submission
       ↓
Client-side validation
       ↓
POST /api/contact
       ↓
Server validation + HTML escaping
       ↓
Resend email delivery
       ↓
Configured recipient inbox
       ↓
Accessible success or error feedback
```

The visitor email is assigned to `replyTo`, while the development sender remains `onboarding@resend.dev`. After verifying a real domain in Resend, update the API route's `from` address to an email on that domain.

For Vercel deployment, add `RESEND_API_KEY` and `CONTACT_EMAIL` under **Project Settings → Environment Variables**.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Check source quality with ESLint |

---

<div align="center">

  ### 🌿 Crafted as a quiet digital home for MAÉRA

  [Visit the live experience →](https://maera-landing-page.vercel.app/)

</div>
