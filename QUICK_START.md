# 🚀 Quick Start Reference

## ⚡ Get Started in 5 Minutes

### 1. Install Dependencies
```bash
# From root directory
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Setup Environment Files
```bash
# Backend
cd backend
copy .env.example .env
# Edit .env with your database credentials

# Frontend
cd ../frontend
copy .env.example .env
# VITE_API_BASE_URL=http://localhost:5000
```

### 3. Setup Database
1. Start XAMPP → Start MySQL
2. Open phpMyAdmin: http://localhost/phpmyadmin
3. Import `backend/schema.sql`
4. Database `portfolio_db` will be created with all tables

### 4. Create Admin Account
```bash
# Start backend first
cd backend
npm run dev

# In another terminal or API tool (Postman):
POST http://localhost:5000/api/auth/register
{
  "email": "admin@example.com",
  "password": "your-password"
}
```

### 5. Run the Project
```bash
# From root directory - runs both frontend and backend
npm run dev

# OR run separately:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

---

## 🌐 Access URLs

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **API Health:** http://localhost:5000/health
- **Admin Login:** http://localhost:5173/admin/login
- **phpMyAdmin:** http://localhost/phpmyadmin

---

## 📝 Common Commands

### Development
```bash
npm run dev              # Run both frontend & backend
npm run dev:backend      # Backend only
npm run dev:frontend     # Frontend only
```

### Build
```bash
npm run build            # Build both
npm run build:backend    # Build backend
npm run build:frontend   # Build frontend
```

### Backend Commands
```bash
cd backend
npm run dev             # Development with hot reload
npm run build           # Compile TypeScript
npm start               # Production mode
npm run type-check      # Check TypeScript types
```

### Frontend Commands
```bash
cd frontend
npm run dev             # Development server
npm run build           # Production build
npm run preview         # Preview production build
npm run lint            # Lint code
```

---

## 🔑 Important API Endpoints

### Authentication
```bash
# Login
POST /api/auth/login
Body: { "email": "admin@example.com", "password": "your-password" }

# Register (first-time only)
POST /api/auth/register
Body: { "email": "admin@example.com", "password": "your-password" }
```

### Public Endpoints
```bash
GET  /api/projects              # All projects
GET  /api/projects/featured     # Featured projects only
GET  /api/projects/:slug        # Single project
GET  /api/skills                # All skills
GET  /api/experience            # All experience
GET  /api/education             # All education
GET  /api/certifications        # All certifications
GET  /api/testimonials          # All testimonials
GET  /api/about                 # About section
POST /api/contact               # Submit contact form
```

### Protected Endpoints (Need JWT Token)
```bash
# Add header: Authorization: Bearer YOUR_JWT_TOKEN

POST   /api/projects            # Create project
PUT    /api/projects/:id        # Update project
DELETE /api/projects/:id        # Delete project
GET    /api/leads               # Get all leads
PUT    /api/leads/:id           # Update lead status
# Similar for skills, experience, education, etc.
```

---

## 🎨 Customization Checklist

### Personal Information
- [ ] Update name in `frontend/src/pages/Home.tsx`
- [ ] Update tagline in `frontend/src/pages/Home.tsx`
- [ ] Update bio in database `about` table
- [ ] Update social links in `frontend/src/components/layout/Footer.tsx`
- [ ] Replace logo/favicon in `frontend/public/`

### Branding
- [ ] Update site title in `frontend/index.html`
- [ ] Update meta description in `frontend/index.html`
- [ ] Update theme colors in `frontend/tailwind.config.js`
- [ ] Update Open Graph images

### API Keys
- [ ] Get Twilio credentials → Add to backend `.env`
- [ ] Get Resend API key → Add to backend `.env`
- [ ] Get Sanity Project ID → Add to frontend `.env` (optional)
- [ ] Generate strong JWT_SECRET → Add to backend `.env`

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if MySQL is running
# Check .env file exists
# Verify database credentials
```

### Frontend API errors
```bash
# Ensure backend is running on port 5000
# Check VITE_API_BASE_URL in frontend/.env
# Open browser console for error details
```

### Database issues
```bash
# Verify XAMPP MySQL is running
# Check if portfolio_db exists
# Re-import schema.sql if needed
```

### CORS errors
```bash
# Check FRONTEND_URL in backend/.env matches your frontend URL
# Default: http://localhost:5173
```

---

## 📁 Key Files to Edit

### Customize Your Data
1. `backend/schema.sql` - Edit sample data or add new tables
2. `frontend/src/pages/Home.tsx` - Update hero section
3. `frontend/src/components/layout/Footer.tsx` - Update footer links
4. `frontend/tailwind.config.js` - Change theme colors

### Add Features
1. `backend/src/routes/` - Add new API endpoints
2. `frontend/src/pages/` - Add new pages
3. `frontend/src/utils/api.ts` - Add new API functions
4. `frontend/src/types/index.ts` - Add TypeScript types

---

## 🚀 Deployment Checklist

### Before Deployment
- [ ] Test all features locally
- [ ] Update environment variables for production
- [ ] Remove or disable `/api/auth/register` route
- [ ] Update CORS settings in backend
- [ ] Build and test production builds

### Vercel (Frontend)
- [ ] Connect GitHub repo
- [ ] Set root directory to `frontend`
- [ ] Add environment variables
- [ ] Deploy

### Railway (Backend + MySQL)
- [ ] Create new project
- [ ] Add MySQL service
- [ ] Connect GitHub repo
- [ ] Set root directory to `backend`
- [ ] Add environment variables
- [ ] Deploy

---

## 💡 Pro Tips

1. **Use TypeScript** - All files are typed, use auto-complete!
2. **Native Fetch** - No Axios anywhere, pure fetch API
3. **Raw SQL** - Direct queries, no ORM overhead
4. **Hot Reload** - Changes reflect instantly
5. **Component Lazy Loading** - Pages load on demand

---

## 📚 Learn More

- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com
- Express.js: https://expressjs.com
- MySQL: https://dev.mysql.com/doc

---

## ✅ Next Steps

1. ✅ Project setup complete
2. 🔄 Start development servers
3. 🎨 Customize design and content
4. 📝 Add your projects, skills, experience
5. 🧪 Test all features
6. 🚀 Deploy to production

---

**Happy Coding! 🎉**
