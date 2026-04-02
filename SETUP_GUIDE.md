# Portfolio Website - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- XAMPP with MySQL running (for local development)
- Git installed
- Code editor (VS Code recommended)

---

## 📦 Installation Steps

### 1. Install Root Dependencies
```bash
npm install
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Edit .env file and add your credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=portfolio_db
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# TWILIO_ACCOUNT_SID=your-twilio-account-sid
# TWILIO_AUTH_TOKEN=your-twilio-auth-token
# TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
# YOUR_WHATSAPP_NUMBER=+919XXXXXXXXX
# RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Database Setup

1. Start XAMPP and open phpMyAdmin
2. Go to http://localhost/phpmyadmin
3. Click "Import" tab
4. Select the `backend/schema.sql` file
5. Click "Go" to run the SQL script
6. Database `portfolio_db` with all tables will be created

### 4. Create Admin Account

After starting the backend server, create your admin account:

**Option 1: Using API tool (Postman/Thunder Client)**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "your-secure-password"
}
```

**Option 2: Using curl**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"your-secure-password\"}"
```

### 5. Frontend Setup

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Edit .env file
# VITE_API_BASE_URL=http://localhost:5000
# VITE_SANITY_PROJECT_ID=your-sanity-project-id
# VITE_SANITY_DATASET=production
```

---

## 🏃 Running the Project

### Option 1: Run Both (Recommended)
From the root directory:
```bash
npm run dev
```

### Option 2: Run Separately

**Backend:**
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

**Frontend:**
```bash
cd frontend
npm run dev
```
Client runs on http://localhost:5173

---

## 🔑 API Endpoints

### Public Endpoints
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:slug` - Get project by slug
- `GET /api/skills` - Get all skills
- `GET /api/experience` - Get all experience
- `GET /api/education` - Get all education
- `GET /api/certifications` - Get all certifications
- `GET /api/testimonials` - Get all testimonials
- `GET /api/about` - Get about section
- `POST /api/contact` - Submit contact form
- `POST /api/auth/login` - Admin login

### Protected Endpoints (Requires JWT Token)
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/skills` - Create skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill
- (Similar CRUD for experience, education, certifications, testimonials)
- `GET /api/leads` - Get all leads
- `PUT /api/leads/:id` - Update lead status
- `PUT /api/about` - Update about section

---

## 🧪 Testing the API

### 1. Test Health Check
```bash
curl http://localhost:5000/health
```

### 2. Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"your-password\"}"
```

### 3. Test Protected Route
Replace `YOUR_TOKEN` with the token from login response:
```bash
curl http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🎨 Customization

### Update Theme Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  background: '#0A0A0F',
  cardBg: '#1A1A2E',
  primary: {
    cyan: '#00D4FF',
    purple: '#7B2FFF',
  },
}
```

### Update Personal Info
Edit `frontend/src/pages/Home.tsx`:
- Change "Your Name" to your name
- Update tagline
- Update social links

Edit `frontend/src/components/layout/Footer.tsx`:
- Update social media links
- Update contact info

---

## 📱 Twilio WhatsApp Setup

1. Sign up at https://www.twilio.com/
2. Get your Account SID and Auth Token
3. Enable WhatsApp in Twilio Console
4. Get WhatsApp Sandbox number
5. Connect your WhatsApp number
6. Add credentials to `.env` file

---

## 📧 Resend Email Setup

1. Sign up at https://resend.com/
2. Verify your domain (or use dev domain)
3. Get API key
4. Add to `.env` file
5. Update "from" email in `backend/src/routes/contact.ts`

---

## 📝 Sanity CMS Setup (Optional)

1. Sign up at https://www.sanity.io/
2. Create new project
3. Set up blog schema
4. Get Project ID and Dataset
5. Add to frontend `.env` file
6. Implement blog fetching in `frontend/src/pages/Blog.tsx`

---

## 🚀 Production Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Go to https://vercel.com/
3. Import GitHub repository
4. Select `frontend` folder as root
5. Add environment variables:
   - `VITE_API_BASE_URL` = Your Railway backend URL
   - `VITE_SANITY_PROJECT_ID` = Your Sanity project ID
   - `VITE_SANITY_DATASET` = production
6. Deploy

### Backend (Railway)

1. Push code to GitHub
2. Go to https://railway.app/
3. New Project → Deploy from GitHub
4. Select repository
5. Add MySQL service
6. Add all environment variables
7. Set root directory to `backend`
8. Deploy

---

## 🛠️ Development Tips

### Hot Reload
Both frontend and backend support hot reload. Changes are reflected immediately.

### Database Changes
After modifying `schema.sql`, re-import it in phpMyAdmin or run:
```bash
mysql -u root -p portfolio_db < schema.sql
```

### Type Safety
Both frontend and backend use TypeScript. Run type checks:
```bash
# Backend
cd backend
npm run type-check

# Frontend
cd frontend
npm run build
```

---

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running in XAMPP
- Verify database exists
- Check `.env` file configuration

### Frontend API calls fail
- Ensure backend is running
- Check `VITE_API_BASE_URL` in frontend `.env`
- Check browser console for CORS errors

### Database connection error
- Verify MySQL service is running
- Check database credentials in `.env`
- Ensure `portfolio_db` database exists

---

## 📚 Tech Stack Summary

**Frontend:**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Three.js
- GSAP
- Framer Motion
- Native Fetch API (No Axios)

**Backend:**
- Node.js + Express.js
- TypeScript
- MySQL2 (Raw SQL)
- JWT Authentication
- Twilio WhatsApp API
- Resend Email API

**Database:**
- MySQL

---

## 📞 Support

For issues and questions, check:
- Database logs in XAMPP
- Backend console output
- Browser developer console
- Network tab for API calls

---

## 📄 License

Private Project - All Rights Reserved
