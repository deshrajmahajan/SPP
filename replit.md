# Sampad Prudentia Partners - Financial Advisory Website

## Overview

Sampad Prudentia Partners is a premier knowledge outsourcing firm delivering institutional-grade financial advisory and investment banking services. This is a modern, responsive web application built to showcase the company's services, client segments, case studies, and industry insights. The application targets investment banks, private equity firms, and corporate strategy teams globally, with a focus on data-driven insights and professional presentation.

The website serves as the digital presence for a New Delhi-based firm that positions itself as providing "institutional-grade research capabilities at competitive Indian pricing with global expertise."

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Libraries:**
- **React 18** with TypeScript for type-safe component development
- **Wouter** for lightweight client-side routing (alternative to React Router)
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **TanStack Query (React Query)** for server state management and data fetching

**UI Framework:**
- **Shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **CSS Variables** for theming with customizable color palette
- Typography: Playfair Display (serif for headings) and Inter (sans-serif for body text)

**Design Principles:**
- Mobile-first responsive design with breakpoints at 1200px, 768px, and 480px
- Minimalist elegance with strategic whitespace
- Smooth animations using CSS3 transitions and scroll-based effects
- Color scheme: Deep navy blue primary (#0B1426), white, accent gold (#D4AF37)

**Component Structure:**
- Reusable UI components in `client/src/components/ui/`
- Page-level components in `client/src/pages/`
- Custom hooks in `client/src/hooks/` for scroll animations, count-up effects, and mobile detection
- Shared layout wrapper with Navigation and Footer

### Backend Architecture

**Server Framework:**
- **Express.js** running on Node.js for HTTP server
- **TypeScript** throughout the codebase for type safety
- Custom Vite middleware integration for development HMR
- RESTful API structure (routes prefixed with `/api`)

**Storage Layer:**
- **In-memory storage** implementation (`MemStorage`) as the default data layer
- Interface-based storage design (`IStorage`) for easy swapping to persistent databases
- Schema defined with **Drizzle ORM** for PostgreSQL compatibility
- User model with username/password authentication structure

**Development & Production:**
- Development: `tsx` for running TypeScript directly with hot reload
- Production: `esbuild` for server bundling, Vite for client bundling
- Separate build outputs: `dist/public` for frontend, `dist/` for backend

### Database Schema

**ORM & Database:**
- **Drizzle ORM** configured for PostgreSQL dialect
- **Neon Database Serverless** driver (@neondatabase/serverless)
- Schema location: `shared/schema.ts` for shared types between client and server
- Migrations stored in `./migrations` directory

**Current Schema:**
- `users` table with UUID primary key (auto-generated)
- Fields: username (unique), password
- Zod validation schemas using `drizzle-zod` for runtime type checking

### Authentication & Authorization

Currently implemented as a basic structure:
- User schema with username/password fields
- In-memory storage for user data (no persistence by default)
- Session management setup ready with `connect-pg-simple` (PostgreSQL session store)
- No active authentication routes implemented yet (placeholder structure exists)

### Routing Architecture

**Client-Side Routes:**
- `/` - Home page with hero section, services overview, and contact form
- `/services` - Detailed services breakdown
- `/client-segments` - Investment banks, PE firms, and corporate clients
- `/case-studies` - Project case studies and success stories
- `/insights` - Industry insights and thought leadership content
- Fallback 404 page for unmatched routes

**API Routes:**
- Server routes registered in `server/routes.ts` (currently minimal)
- Storage interface methods for CRUD operations
- Logging middleware for API request tracking

### Styling System

**Tailwind Configuration:**
- Custom color palette using CSS variables
- Border radius system: lg (0.5rem), md, sm
- Custom font families: Inter (sans), Playfair Display (serif)
- Custom background gradients for hero sections and cards
- Responsive design utilities with breakpoints

**CSS Architecture:**
- Global styles in `client/src/index.css`
- Component-scoped styles using Tailwind classes
- Smooth scroll behavior and overflow control
- Custom animations for fade-in, slide-up effects

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query** (v5.60.5) - Server state management
- **express** - Backend HTTP server
- **react** & **react-dom** - UI framework
- **wouter** - Client-side routing
- **vite** - Build tool and dev server

### UI & Styling
- **@radix-ui/react-*** - Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - CSS variant management
- **clsx** & **tailwind-merge** - Conditional class name utilities
- **lucide-react** - Icon library

### Database & ORM
- **drizzle-orm** (v0.39.1) - TypeScript ORM
- **drizzle-zod** - Zod schema generation from Drizzle
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver
- **drizzle-kit** - Database migration tooling

### Form Management
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Form validation resolvers
- **zod** - Schema validation

### Development Tools
- **@replit/vite-plugin-*** - Replit-specific development plugins
- **typescript** - Type checking
- **tsx** - TypeScript execution for development
- **esbuild** - Production bundling

### Utilities
- **date-fns** - Date formatting and manipulation
- **embla-carousel-react** - Carousel/slider functionality
- **cmdk** - Command palette component
- **nanoid** - Unique ID generation

### Notable Architecture Decisions

1. **Wouter over React Router**: Chosen for smaller bundle size and simpler API while maintaining routing capabilities

2. **In-Memory Storage with Interface Pattern**: Allows rapid prototyping while maintaining structure for easy database integration later

3. **Drizzle ORM**: Selected for its TypeScript-first approach and serverless compatibility, even though not actively used with a database yet

4. **Shadcn/ui Components**: Provides accessible, customizable components without the overhead of a full component library

5. **CSS Variables for Theming**: Enables dynamic theming and maintains consistency across the application

6. **Module Path Aliases**: Configured for clean imports (`@/`, `@shared/`, `@assets/`)