# Personal Portfolio Website

A full-stack personal portfolio website serving as both a professional resume and freelancing business website.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Three.js (3D animations)
- GSAP with ScrollTrigger
- Framer Motion
- Native Fetch API

### Backend
- Node.js with Express.js
- TypeScript
- MySQL2 (raw SQL queries)
- JWT authentication
- Twilio WhatsApp API
- Resend email API

### Database
- MySQL (Local: XAMPP, Production: Railway)

## Project Structure

```
portfolio/
├── frontend/          # React TypeScript Vite app
├── backend/           # Express.js TypeScript server
└── README.md
```

## Local Development Setup

### Prerequisites
- Node.js 18+
- XAMPP with MySQL running
- npm or pnpm

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portfolio_db
   DB_PORT=3306
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   TWILIO_ACCOUNT_SID=your-twilio-account-sid
   TWILIO_AUTH_TOKEN=your-twilio-auth-token
   TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
   YOUR_WHATSAPP_NUMBER=+919XXXXXXXXX
   RESEND_API_KEY=your-resend-api-key
   PORT=5000
   ```

4. Create database in phpMyAdmin:
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Create database named `portfolio_db`
   - Import `schema.sql` file

5. Start development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   VITE_API_BASE_URL=http://localhost:5000
   VITE_SANITY_PROJECT_ID=your-sanity-project-id
   VITE_SANITY_DATASET=production
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

5. Open browser at http://localhost:5173

## Production Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables in Vercel dashboard

### Backend (Railway)
1. Connect GitHub repository to Railway
2. Add MySQL service in Railway
3. Set start command: `npm start`
4. Add all environment variables in service settings

## Features

- 🎨 Dark futuristic design with Three.js animations
- 📱 Fully responsive
- 🔐 JWT-based admin panel
- 📧 WhatsApp & Email notifications via Twilio & Resend
- 📝 Blog integration with Sanity CMS
- ⚡ Optimized performance with lazy loading
- 🎯 SEO optimized with meta tags and structured data
- 🚀 Type-safe with TypeScript throughout

## Admin Panel

Access at `/admin` route. Default credentials to be set during first setup.

## License

Private Project
