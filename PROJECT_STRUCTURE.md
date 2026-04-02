# Portfolio Website - Complete Folder Structure

```
portfolio/
│
├── README.md                      # Project overview and quick start
├── SETUP_GUIDE.md                # Detailed setup instructions
├── package.json                   # Root package.json with workspace scripts
├── .gitignore                     # Git ignore rules
│
├── backend/                       # Express.js TypeScript Server
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts       # MySQL connection pool configuration
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.ts           # JWT authentication middleware
│   │   │
│   │   ├── routes/
│   │   │   ├── projects.ts       # Projects CRUD endpoints
│   │   │   ├── skills.ts         # Skills CRUD endpoints
│   │   │   ├── experience.ts     # Experience CRUD endpoints
│   │   │   ├── education.ts      # Education CRUD endpoints
│   │   │   ├── certifications.ts # Certifications CRUD endpoints
│   │   │   ├── testimonials.ts   # Testimonials CRUD endpoints
│   │   │   ├── about.ts          # About section endpoints
│   │   │   ├── contact.ts        # Contact form submission + notifications
│   │   │   ├── leads.ts          # Leads management (admin)
│   │   │   └── auth.ts           # Login and registration
│   │   │
│   │   └── index.ts              # Express server entry point
│   │
│   ├── schema.sql                # Complete MySQL database schema
│   ├── package.json              # Backend dependencies
│   ├── tsconfig.json             # TypeScript configuration
│   ├── .env.example              # Environment variables template
│   └── .env                      # Environment variables (create from .env.example)
│
└── frontend/                     # React TypeScript Vite App
    ├── public/
    │   ├── robots.txt            # SEO robots file
    │   ├── sitemap.xml           # SEO sitemap
    │   └── vite.svg              # Favicon/logo
    │
    ├── src/
    │   ├── assets/               # Static assets (images, icons, etc.)
    │   │
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Navbar.tsx    # Sticky navbar with scroll effect
    │   │   │   └── Footer.tsx    # Footer with social links
    │   │   │
    │   │   └── ui/
    │   │       ├── LoadingSpinner.tsx  # Loading spinner component
    │   │       └── ...           # shadcn/ui components (Button, Card, etc.)
    │   │
    │   ├── pages/
    │   │   ├── Home.tsx          # Homepage with hero, stats, featured projects
    │   │   ├── About.tsx         # About page
    │   │   ├── Skills.tsx        # Skills with animated progress bars
    │   │   ├── Experience.tsx    # Professional experience timeline
    │   │   ├── Education.tsx     # Education timeline
    │   │   ├── Projects.tsx      # All projects with filtering
    │   │   ├── ProjectDetail.tsx # Single project detail page
    │   │   ├── Services.tsx      # Services and pricing packages
    │   │   ├── Blog.tsx          # Blog posts listing
    │   │   ├── BlogPost.tsx      # Single blog post
    │   │   ├── Certifications.tsx # Certifications grid
    │   │   ├── Contact.tsx       # Contact form
    │   │   ├── NotFound.tsx      # 404 page
    │   │   │
    │   │   └── admin/
    │   │       ├── AdminLogin.tsx    # Admin login page
    │   │       └── AdminDashboard.tsx # Admin dashboard
    │   │
    │   ├── context/
    │   │   └── AuthContext.tsx   # Authentication context provider
    │   │
    │   ├── hooks/
    │   │   └── index.ts          # Custom React hooks
    │   │                         # - useIsMobile
    │   │                         # - useScrollDirection
    │   │                         # - useScrollPosition
    │   │                         # - useDocumentMeta
    │   │                         # - useLocalStorage
    │   │                         # - useDebounce
    │   │                         # - useIntersectionObserver
    │   │                         # - useWindowSize
    │   │
    │   ├── types/
    │   │   └── index.ts          # All TypeScript interfaces
    │   │                         # - Project, Skill, Experience, etc.
    │   │                         # - API request/response types
    │   │
    │   ├── utils/
    │   │   ├── api.ts            # Fetch API wrapper with all endpoints
    │   │   │                     # - Native fetch (NO AXIOS)
    │   │   │                     # - Fully typed with TypeScript
    │   │   │                     # - JWT token handling
    │   │   │                     # - Error handling
    │   │   │
    │   │   └── helpers.ts        # Helper utility functions
    │   │                         # - cn (class merger)
    │   │                         # - formatDate
    │   │                         # - debounce, throttle
    │   │                         # - generateSlug
    │   │                         # - truncateText
    │   │                         # - copyToClipboard
    │   │                         # - and more...
    │   │
    │   ├── App.tsx               # Main App component with routing
    │   ├── main.tsx              # React entry point
    │   └── index.css             # Global styles with Tailwind
    │
    ├── index.html                # HTML entry point
    ├── package.json              # Frontend dependencies
    ├── tsconfig.json             # TypeScript configuration
    ├── tsconfig.node.json        # TypeScript config for Vite
    ├── vite.config.ts            # Vite configuration
    ├── tailwind.config.js        # Tailwind CSS configuration (dark futuristic theme)
    ├── postcss.config.js         # PostCSS configuration
    ├── .env.example              # Environment variables template
    └── .env                      # Environment variables (create from .env.example)
```

---

## 📋 Key Features Per File

### Backend Files

**`src/config/database.ts`**
- MySQL2 connection pool
- Auto-reconnect configuration
- Connection testing on startup

**`src/middleware/auth.ts`**
- JWT token verification
- Protected route guard
- User context injection

**`src/routes/*.ts`**
- RESTful API endpoints
- Raw SQL queries with prepared statements
- Proper error handling
- Admin route protection

**`schema.sql`**
- All table definitions
- Sample seed data
- Proper indexes for performance

### Frontend Files

**`src/utils/api.ts`** ⭐ KEY FILE
- Native Fetch API wrapper (NO AXIOS)
- Fully typed with TypeScript generics
- JWT token management
- Base URL from environment variable
- Clean error handling
- All API endpoints in one place

**`src/types/index.ts`**
- TypeScript interfaces for all data models
- API request/response types
- Type safety throughout the app

**`src/hooks/index.ts`**
- Custom React hooks for common patterns
- Mobile detection
- Scroll position tracking
- Document meta management
- And more...

**`src/pages/Home.tsx`**
- Hero section with gradient text
- Animated stats counter
- Featured projects from API
- Native fetch API usage example

**`src/components/layout/Navbar.tsx`**
- Sticky navbar with scroll effects
- Mobile responsive menu
- Active link highlighting
- Smooth transitions

**`tailwind.config.js`**
- Dark futuristic theme colors
- Custom animations
- Custom utility classes
- Font configurations

---

## 🎯 Important Notes

### No Axios - Native Fetch API Only
All HTTP requests use the native browser Fetch API:
```typescript
// ✅ Correct (used throughout)
const data = await fetch(url, options);

// ❌ Wrong (NOT used)
const data = await axios.get(url);
```

### No ORM - Raw SQL Only
All database queries use raw SQL with mysql2:
```typescript
// ✅ Correct (used throughout)
const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);

// ❌ Wrong (NOT used)
const project = await Project.findById(id);
```

### Fully Typed
Both frontend and backend are fully typed with TypeScript

### Environment Based
All configuration through .env files

---

## 🔧 File Count Summary

- **Backend:** ~15 files
- **Frontend:** ~30+ files
- **Total:** ~50 files

All essential files for a production-ready full-stack portfolio website!
