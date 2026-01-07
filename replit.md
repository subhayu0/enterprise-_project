# DataPulse Analytics Dashboard

## Overview

DataPulse is a full-stack analytics dashboard for managing a confectionery distribution business. It provides real-time insights into products, orders, retailers, deliveries, and inventory through a modern React frontend connected to an Express backend with PostgreSQL storage.

The application displays business metrics including sales performance, product popularity, retailer networks, delivery efficiency, and inventory levels through interactive charts and data tables.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Charts**: Recharts for data visualization (Area, Bar, Pie charts)
- **Build Tool**: Vite with HMR support

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript compiled with tsx
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: connect-pg-simple for PostgreSQL session storage

### Data Layer
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema**: Defined in `shared/schema.ts` using Drizzle's pgTable
- **Migrations**: Managed via drizzle-kit with `db:push` command
- **Data Models**:
  - Products (confectionery items with pricing and metadata)
  - Retailers (partner stores with zones and credit terms)
  - Orders (sales transactions with line items)
  - Deliveries (logistics tracking with on-time metrics)
  - Inventory (stock levels and status)

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components and layouts
│       ├── hooks/        # Custom React hooks for data fetching
│       ├── pages/        # Route-level page components
│       └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database access layer
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod
└── migrations/       # Database migration files
```

### Build System
- **Development**: tsx runs the server with hot reload, Vite serves the client
- **Production**: Custom build script using esbuild for server bundling, Vite for client
- **Output**: Compiled to `dist/` directory with server as `index.cjs` and client in `dist/public/`

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: PostgreSQL-backed session storage

### UI Framework
- **Radix UI**: Accessible component primitives (dialogs, menus, forms)
- **shadcn/ui**: Pre-built component library configured in `components.json`
- **Recharts**: React charting library for analytics visualizations

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **Replit Plugins**: Error overlay, cartographer, and dev banner for Replit environment
- **drizzle-kit**: Database schema management and migrations

### Data Processing
- **Zod**: Runtime type validation for API requests/responses
- **date-fns**: Date formatting and manipulation
- **CSV Parsing**: Custom CSV parser for seeding data from attached_assets