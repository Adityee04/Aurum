# Aurum Jewelry E-commerce Website

## Overview

Aurum is a handmade jewelry e-commerce platform targeting Gen Z customers with nature-inspired designs across multiple aesthetic categories (grunge, Y2K, girly-pop, boho, cottagecore). The application features a dreamy, animation-rich shopping experience with Stripe payment integration and a focus on organic, flowing design elements.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- Vite as the build tool and development server with HMR support

**UI Component System**
- Shadcn/UI component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- New York style variant configured in components.json
- Custom color scheme based on HSL with CSS variables for theming

**Animation Strategy**
- Framer Motion for page transitions, scroll-triggered animations, and micro-interactions
- GSAP for complex hero animations and parallax effects
- AnimatePresence for enter/exit animations on route changes
- Scroll-based transforms for parallax backgrounds and fade effects

**State Management**
- Zustand for global cart state with localStorage persistence
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling

**Design System**
- Typography: Cormorant Garamond (headers), Inter (body), Playfair Display (accents)
- Spacing: Tailwind's 4px-based scale
- Custom grid patterns for product catalogs and aesthetic categories
- Responsive breakpoints: mobile-first with md (768px), lg (1024px), xl (1280px)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for API routes
- HTTP server created with Node's native `http` module
- Custom middleware for JSON parsing, logging, and request tracking

**Database Layer**
- Drizzle ORM for type-safe database operations
- Neon serverless PostgreSQL as the database provider
- WebSocket connection via @neondatabase/serverless with ws library
- Schema definition in shared/schema.ts for client-server type sharing

**Data Models**
- **Orders**: Customer email, name, shipping address, cart items (JSONB), total amount, status, Stripe session/payment intent IDs
- **Contact Inquiries**: Customer contact form submissions with status tracking
- **Users**: Basic user authentication structure (currently unused in main flow)
- **Products**: In-memory product catalog with categories, types, pricing, and images

**API Architecture**
- RESTful endpoints under `/api` prefix
- Routes defined in server/routes.ts
- Storage abstraction layer (IStorage interface) for database operations
- Separation of business logic from database implementation

### Payment Processing

**Stripe Integration**
- Dynamic Stripe client creation via Replit Connectors API
- Environment-aware credential fetching (development vs production)
- Checkout Sessions for payment processing
- Webhook support for payment confirmation (prepared but not implemented)
- Publishable key endpoint for client-side initialization

**Connector Pattern**
- Credentials fetched from Replit's connector service at runtime
- Token-based authentication using REPL_IDENTITY or WEB_REPL_RENEWAL
- Environment-specific settings (development/production)

### Build & Deployment

**Build Process**
- Client: Vite builds React app to dist/public
- Server: esbuild bundles Express app to dist/index.cjs
- Selective bundling: Core dependencies bundled, others externalized
- Source maps via @jridgewell/trace-mapping

**Development Environment**
- Vite dev server in middleware mode for HMR
- Custom error overlay via @replit/vite-plugin-runtime-error-modal
- Development banners and cartographer for Replit environment
- Hot reload with nanoid-versioned script tags

**Static File Serving**
- Express serves built client from dist/public
- Fallback to index.html for SPA routing
- Asset aliasing via Vite resolve.alias (@, @shared, @assets)

## External Dependencies

### Third-Party Services

**Payment Gateway**
- Stripe API (v2025-04-30.basil) for checkout and payment processing
- Publishable and secret keys managed via Replit Connectors

**Database**
- Neon Serverless PostgreSQL hosted database
- Connection pooling via @neondatabase/serverless
- DATABASE_URL environment variable for connection string

**Hosting & Deployment**
- Replit platform with connector integration
- Environment detection via REPLIT_DEPLOYMENT flag
- WebSocket support via ws library for database connections

### Key NPM Packages

**UI & Styling**
- @radix-ui/* components (20+ primitive components)
- tailwindcss with autoprefixer
- class-variance-authority for component variants
- clsx and tailwind-merge for className composition

**Animation**
- framer-motion for React animations
- gsap for timeline-based animations
- embla-carousel-react for product carousels

**Data & Forms**
- @tanstack/react-query for server state
- react-hook-form for form management
- zod for schema validation
- drizzle-zod for database schema validation
- zustand for client state with persistence

**Development Tools**
- tsx for TypeScript execution
- drizzle-kit for database migrations
- vite with React plugin
- esbuild for server bundling

### Asset Management

- Product images stored in attached_assets/generated_images
- Stock photography in attached_assets/stock_images
- Vite alias (@assets) for asset imports
- Image optimization handled by Vite build process