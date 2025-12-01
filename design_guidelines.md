# Aurum Jewelry Website - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from high-end e-commerce (Shopify, Goop, Mejuri) combined with Gen Z social platforms (Instagram, Pinterest) to create a dreamy, animated shopping experience that feels both premium and accessible.

## Core Design Principles
1. **Dreamy & Organic**: Flowing, nature-inspired layouts with curved elements echoing jewelry's organic forms
2. **Animation-First**: Every interaction should feel magical and responsive
3. **Multi-Aesthetic Flexibility**: Design system that adapts to showcase grunge, Y2K, girly-pop, boho, and cottagecore equally well
4. **Gen Z Energy**: Bold typography, authentic imagery, and playful micro-interactions

## Typography

**Primary Font**: "Cormorant Garamond" (elegant, serif - for headers and brand elements)
- Hero headline: text-6xl to text-8xl, font-light
- Section headers: text-4xl to text-5xl, font-normal
- Product names: text-2xl, font-medium

**Secondary Font**: "Inter" (clean, modern - for body and UI)
- Body text: text-base to text-lg, font-normal
- Product descriptions: text-sm to text-base, font-light
- UI elements: text-sm, font-medium

**Accent Font**: "Playfair Display" (for slogan and special callouts)
- Slogan: text-3xl, italic

## Layout System

**Spacing Units**: Tailwind utilities of 4, 6, 8, 12, 16, 20, 24 (p-4, m-8, gap-12, etc.)

**Container Strategy**:
- Full-width hero: w-full with inner max-w-7xl
- Content sections: max-w-6xl mx-auto
- Product grids: max-w-screen-2xl
- Text content: max-w-3xl

**Grid Patterns**:
- Product catalog: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Aesthetic categories: grid-cols-2 md:grid-cols-3 lg:grid-cols-5
- Featured collections: grid-cols-1 lg:grid-cols-2

## Animation Strategy

**Scroll-Triggered Animations** (Framer Motion + GSAP):
- Fade-up on scroll for product cards (stagger by 100ms)
- Parallax effects on hero image (0.5x scroll speed)
- Floating/levitating jewelry elements in hero (subtle continuous motion)
- Reveal animations for section headers (slide + fade from left/right alternating)

**Interaction Animations**:
- Product card hover: scale(1.03) + shadow increase, duration-300
- Add to cart: burst particle effect + cart icon shake
- Image galleries: smooth crossfade transitions, duration-500
- Filter buttons: smooth background slide + text color change

**Page Transitions**:
- Route changes: fade out/in with 200ms overlap
- Modal/drawer: slide-in from right (cart), scale from center (product quick-view)

## Component Library

### Navigation
- Sticky header with blur backdrop (backdrop-blur-md)
- Centered logo "Au" with animated gold shimmer on load
- Minimal menu: Shop, About, Contact
- Animated cart icon with item count badge (bounce on add)

### Hero Section
**Layout**: Full viewport height (min-h-screen) split design
- Left: Animated "Au" logo with floating jewelry pieces orbiting
- Right: Headline "Crafting Your Vibe, One Piece at a Time" with CTA
- Background: Subtle gradient with animated noise texture
- Scroll indicator: Animated down arrow with pulsing glow

### Product Cards
- Aspect ratio 3:4 for product images
- Hover state: Image zoom (scale-110) + overlay with quick-view button
- Rounded corners: rounded-2xl
- Shadow: shadow-lg on hover
- Price tag: Overlaid bottom-right with backdrop blur

### Category Showcase
- Large clickable aesthetic tiles (Grunge, Y2K, Girly-Pop, Boho, Cottagecore)
- Each with representative jewelry image + aesthetic name overlay
- Hover: Color tint matching aesthetic + scale effect
- Layout: Full-width masonry-style grid with varying heights

### Product Page
- Image gallery: Main large image + thumbnail strip below
- Zoom on click: Modal with 2x magnification
- Sticky add-to-cart section on scroll (mobile)
- Tabs for Description, Materials, Care Instructions with slide transitions

### Shopping Cart
- Slide-in drawer from right
- Animated item list with remove button (fade + slide out)
- Sticky checkout button at bottom
- Empty state: Illustration with playful "Nothing here yet" message

### Footer
- Multi-column layout: About, Shop, Social, Newsletter
- Newsletter signup with animated success state
- Social icons with hover lift effect
- Earthy divider illustration at top

## Images

**Hero Section**: 
- Large background: Dreamy, soft-focus image of jewelry in natural setting (moss, stone, wood textures) with subtle bokeh
- Floating elements: Transparent PNG cutouts of 3-4 jewelry pieces with drop shadows

**Product Images**:
- Lifestyle shots: Jewelry worn/styled in context of each aesthetic
- Detail shots: Macro photography highlighting craftsmanship
- Flat lays: Arranged on natural textures (wood, marble, fabric)

**Category Headers**:
- Each aesthetic category gets a mood board style hero image representing that vibe

**About Page**:
- Nature inspiration collage: Organic textures that inspired designs
- Team photos: Casual, authentic shots in natural lighting

## Forms & Inputs
- Rounded input fields: rounded-xl with soft shadows
- Focus state: Animated border glow (ring-2 ring-gold-400)
- Inline validation with smooth fade-in messages
- Animated checkbox/radio with checkmark draw animation

## Buttons
**Primary CTA**: 
- Rounded-full, px-8 py-4
- Hover: Slight lift (translate-y-[-2px]) + shadow increase
- Active: Scale down slightly (scale-95)

**Secondary**: 
- Outlined variant with border animation on hover

**On-Image Buttons** (Hero, Category tiles):
- Backdrop-blur-md background
- No additional hover states (button handles its own)

## Responsive Breakpoints
- Mobile-first approach
- Key breakpoint: md (768px) for 2-column layouts
- Desktop optimization: lg (1024px) for full multi-column grids
- Reduce animation complexity on mobile for performance

## Key UX Patterns
- Infinite scroll for product catalog with loading skeleton
- Quick-view modal for products without leaving catalog
- Persistent cart count in header
- Toast notifications for cart actions (slide from top-right)
- Breadcrumb navigation on product pages
- Recently viewed products section (horizontal scroll)
- Filter sidebar (desktop) vs bottom sheet (mobile)