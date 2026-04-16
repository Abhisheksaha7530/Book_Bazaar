# Copilot Instructions for AI Coding Agents

## Project Overview
- **Monorepo** with two main apps:
  - `Backend/`: Node.js/Express REST API for book rental/sales, user management, orders, reviews, etc.
  - `Finalyearproject/`: Next.js 14+ (App Router) frontend for user-facing web app.

## Architecture & Data Flow
- **Backend** exposes REST endpoints (see `Backend/src/routes/`) for books, users, orders, rentals, reviews, etc.
- **Frontend** communicates with backend via HTTP (see `Finalyearproject/utils/api.ts`).
- **Database** config in `Backend/src/config/db.js` (likely MongoDB, check for connection logic).
- **Cloudinary** integration for file uploads (see `Backend/src/config/cloudinary.js` and related middleware).

## Developer Workflows
- **Backend**
  - Start: `node Backend/server.js` (or use `nodemon` for hot reload)
  - No explicit test/build scripts found—add if needed.
- **Frontend**
  - Start: `npm run dev` in `Finalyearproject/` (Next.js dev server)
  - Uses Tailwind CSS (`tailwind.config.js`), PostCSS, and custom components in `components/`

## Project Conventions & Patterns
- **Backend**
  - Controllers in `src/controllers/`, models in `src/models/`, routes in `src/routes/`
  - Middleware in `src/middlewares/` (e.g., `auth.middleware.js`, `upload.middleware.js`)
  - Utility helpers in `src/Utils/`
- **Frontend**
  - Pages in `app/` (App Router structure)
  - Shared React components in `components/`
  - Custom hooks in `hook/` (e.g., `useAuth.ts`)
  - Utility functions in `utils/` (API, auth, history)
  - Type definitions in `utlis/type.ts` (note typo: should be `utils`)

## Integration Points
- **API URLs**: Update endpoints in `Finalyearproject/utils/api.ts` if backend URL changes.
- **Cloudinary**: File upload logic in backend middleware and helpers.
- **Authentication**: JWT-based, see `auth.middleware.js` and `useAuth.ts`.

## Notable Patterns/Deviations
- **Typo**: `utlis/type.ts` should be `utils/type.ts` for consistency.
- **No monorepo tooling** (e.g., Turborepo, Lerna) detected—manage each app separately.
- **No explicit test setup**—add tests in `Backend/` and `Finalyearproject/` as needed.

## Key Files & Directories
- `Backend/server.js`: Backend entry point
- `Backend/src/routes/`: API route definitions
- `Backend/src/controllers/`: Business logic
- `Backend/src/models/`: Data models
- `Finalyearproject/app/`: Next.js pages
- `Finalyearproject/components/`: Shared UI components
- `Finalyearproject/utils/api.ts`: API integration layer

---

**For AI agents:**
- Follow existing folder structure and naming conventions.
- Reference and reuse patterns from existing controllers, routes, and components.
- When adding new features, update both backend and frontend as needed for end-to-end functionality.
- Ask for clarification if workflow, integration, or conventions are unclear.
