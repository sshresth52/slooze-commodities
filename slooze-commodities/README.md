#  Slooze Commodities Management System

A modern, production-grade inventory management system built with Next.js 14, TypeScript, and GraphQL. Features role-based access control, real-time search/filtering, and a beautiful light/dark theme.

![Slooze Commodities](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwind-css)

##  Features

###  Authentication & Authorization
- **Secure Login System** with JWT-like token management
- **Role-Based Access Control (RBAC)** with two roles:
  - **Manager**: Full access to dashboard and products
  - **Store Keeper**: Access to products only
- **Session Persistence** via localStorage
- **Route Guards** preventing unauthorized access

### Dashboard (Manager Only)
- **Real-time Statistics**:
  - Total products count
  - Low stock alerts (items < 10)
  - Total categories
  - Last updated timestamp
- **Animated Stat Cards** with gradient backgrounds
- **Skeleton Loaders** for smooth UX

### Product Management
- **CRUD Operations**: Create, Read, Update products
- **Advanced Filtering**:
  - Real-time search by product name
  - Filter by category
  - Sort by name or stock (ascending/descending)
- **Stock Alerts**: Visual indicators for low stock items
- **Form Validation**: Client-side validation with error feedback
- **Responsive Table**: Horizontal scroll on mobile

### UI/UX Excellence
- **Light/Dark Mode** with smooth transitions
- **Theme Persistence** across sessions
- **Gradient Designs** and modern aesthetics
- **Smooth Animations** and micro-interactions
- **Fully Responsive** (mobile, tablet, desktop)
- **Accessible** with ARIA labels and keyboard navigation

## Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript 5
- React 18
- Tailwind CSS 4

**State Management:**
- React Context API
- Apollo Client (GraphQL)

**API:**
- Next.js API Routes
- GraphQL (mocked backend)

**Testing:**
- React Testing Library
- Jest

## Prerequisites

- Node.js 18.17+ or 20+
- npm or yarn
- Modern web browser

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd slooze-commodities
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3001]

### 4. Run Tests
```bash
npm test
```

### 5. Build for Production
```bash
npm run build
npm start
```

## Demo Credentials

### Manager Account
```
Email: manager@slooze.dev
Password: Password123
Access: Dashboard + Products
```

### Store Keeper Account
```
Email: keeper@slooze.dev
Password: Password123
Access: Products only
```

## Project Structure
```
slooze-commodities/
├── app/
│   ├── api/
│   │   └── graphql/
│   │       └── route.ts          # Mock GraphQL API
│   ├── dashboard/
│   │   └── page.tsx              # Dashboard (Manager only)
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── products/
│   │   ├── components/
│   │   │   ├── ProductForm.tsx   # Add/Edit form
│   │   │   └── ProductTable.tsx  # Products table
│   │   └── page.tsx              # Products page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Root redirect
│   └── globals.css               # Global styles
├── components/
│   ├── AuthGuard.tsx             # Route protection
│   ├── Sidebar.tsx               # Navigation sidebar
│   ├── Topbar.tsx                # Header
│   └── ThemeProvider.tsx         # Theme context
├── context/
│   └── AuthContext.tsx           # Auth state
├── lib/
│   ├── apollo-client.ts          # Apollo config
│   ├── graphql/
│   │   ├── mutations.ts          # GraphQL mutations
│   │   └── queries.ts            # GraphQL queries
│   └── types.ts                  # TypeScript types
├── __tests__/
│   ├── AuthGuard.test.tsx
│   └── Sidebar.test.tsx
└── README.md
```

## Data Flow
```
User Action
    ↓
React Component
    ↓
Apollo Client (GraphQL)
    ↓
Next.js API Route (/api/graphql)
    ↓
Mock Data Store (In-Memory)
    ↓
Response
    ↓
Component Updates
```

## Key Assumptions

1. **Mock Backend**: Uses in-memory data storage (resets on server restart)
2. **GraphQL Schema**: Designed to mimic NestJS + Prisma backend
3. **Authentication**: Simple token-based (not production-grade JWT)
4. **Data Persistence**: Changes persist during session only
5. **Sample Data**: Pre-populated with 5 products for demo

## Future Enhancements

### Backend Integration
- [ ] Replace mock API with real NestJS + Prisma backend
- [ ] Implement proper JWT authentication
- [ ] Add PostgreSQL/MongoDB database
- [ ] Add refresh token mechanism

### Features
- [ ] Product deletion
- [ ] Bulk operations (delete, update)
- [ ] Advanced analytics and charts
- [ ] Export data (CSV, PDF)
- [ ] Real-time updates (WebSocket)
- [ ] Image upload for products
- [ ] Barcode scanning
- [ ] Multi-language support

### UX Improvements
- [ ] Advanced search (fuzzy matching)
- [ ] Keyboard shortcuts
- [ ] Undo/Redo functionality
- [ ] Toast notifications
- [ ] Loading skeletons for all pages

### Testing
- [ ] Increase test coverage to 80%+
- [ ] E2E tests with Playwright/Cypress
- [ ] Visual regression tests


## Author

**Sudhanshu**
- B.Tech from IIT Indore
- LinkedIn: []
- Email: [sshresth52georgian@gmail.com]

## Acknowledgments

- Built as a take-home challenge for Slooze
- Inspired by modern SaaS inventory systems
- UI/UX patterns from Vercel, Linear, and Stripe

---

**Built using Next.js, TypeScript, and Tailwind CSS**