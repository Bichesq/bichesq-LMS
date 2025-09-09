# LMS Platform - Setup and Deployment Guide

A comprehensive Learning Management System built with Next.js, Express.js, and Supabase.

## 🚀 Features

- **Authentication & Roles**: Supabase Auth with email/password + OAuth (Admin, Instructor, Student)
- **Course Management**: Create, edit, publish courses with modules and lessons
- **Video Streaming**: Vimeo integration for secure video hosting
- **Payments**: Stripe integration for course purchases and subscriptions
- **Progress Tracking**: Lesson completion and course progress
- **Quizzes & Certificates**: Auto-grading quizzes and PDF certificate generation
- **AI Q&A**: OpenAI GPT-4 powered course assistance
- **PWA Support**: Offline lesson downloads
- **Analytics**: User engagement and course performance metrics

## 🏗️ Architecture

```
d:/DevTown Clone/
├── frontend/          # Next.js 14 app (TypeScript + Tailwind)
├── backend/           # Express.js API server
├── shared/            # Shared types and utilities
├── supabase/          # Database schema and migrations
└── docs/              # Documentation
```

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account
- Vimeo account
- OpenAI API key

## ⚙️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Go to Settings > Database to get your database password

### 3. Database Schema

Run the SQL schema in your Supabase SQL editor:

```sql
-- Copy the contents of supabase/schema.sql
```

Then run the seed data:

```sql
-- Copy the contents of supabase/seed.sql
```

### 4. Environment Variables

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Supabase
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# JWT
JWT_SECRET=your-jwt-secret

# Stripe
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key

# OpenAI
OPENAI_API_KEY=your-openai-api-key

# Vimeo
VIMEO_CLIENT_ID=your-vimeo-client-id
VIMEO_CLIENT_SECRET=your-vimeo-client-secret
VIMEO_ACCESS_TOKEN=your-vimeo-access-token
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### 5. Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the dashboard
3. Set up webhook endpoints for payment events:
   - Endpoint URL: `https://your-backend-url/api/payments/webhook`
   - Events: `checkout.session.completed`, `invoice.payment_succeeded`

### 6. Vimeo Setup

1. Create a Vimeo account and developer app
2. Get your client credentials
3. Set up private video folders for course content

### 7. OpenAI Setup

1. Get an API key from [OpenAI](https://platform.openai.com)
2. Ensure you have credits for GPT-4 usage

## 🚀 Running the Application

### Development

```bash
# Start backend
cd backend
npm run dev

# Start frontend (in another terminal)
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Build

```bash
# Build backend
cd backend
npm run build

# Build frontend
cd frontend
npm run build
```

## 📊 Database Schema

### Core Tables

- **users**: User profiles with roles
- **courses**: Course information and metadata
- **modules**: Course organization structure
- **lessons**: Individual lessons with video content
- **enrollments**: Student course access
- **progress**: Learning progress tracking
- **payments**: Transaction management
- **reviews**: Course feedback system
- **quizzes**: Assessment system
- **certificates**: Completion verification
- **announcements**: Course communications
- **discussions**: Q&A and community features

## 🔐 Authentication

The system uses Supabase Auth with JWT tokens. Supported authentication methods:

- Email/Password
- OAuth providers (Google, GitHub, etc.)
- Magic links

## 💳 Payment Integration

Stripe handles all payment processing:

- One-time course purchases
- Subscription-based access
- Webhook handling for payment confirmations
- Refund processing

## 🎥 Video Streaming

Vimeo provides secure video hosting:

- Private video URLs
- Access control per enrollment
- Video analytics
- Multiple quality options

## 🤖 AI Features

OpenAI GPT-4 powers:

- Course Q&A assistant
- Lesson transcript analysis
- Automated content summaries
- Personalized recommendations

## 📱 PWA Features

- Offline lesson access
- Service worker caching
- Installable web app
- Background sync

## 📈 Analytics

Track:

- User engagement metrics
- Course completion rates
- Revenue analytics
- Student progress insights

## 🚀 Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Backend (Heroku/Railway)

1. Create a new app
2. Set environment variables
3. Deploy from GitHub or CLI

### Database (Supabase)

- Supabase handles database hosting
- Automatic backups and scaling
- Built-in analytics

## 🔧 API Documentation

### Authentication Endpoints

```
POST /api/auth/login
POST /api/auth/register
GET /api/auth/me
POST /api/auth/logout
POST /api/auth/refresh
```

### Course Endpoints

```
GET /api/courses/published
GET /api/courses/:id
POST /api/courses (instructor+)
PUT /api/courses/:id (instructor+)
DELETE /api/courses/:id (instructor+)
```

### Enrollment Endpoints

```
GET /api/enrollments
POST /api/enrollments
GET /api/enrollments/:courseId/progress
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please create an issue in the GitHub repository or contact the development team.

---

## 🎯 Next Steps

1. Set up all third-party services (Supabase, Stripe, Vimeo, OpenAI)
2. Configure environment variables
3. Run the database migrations
4. Test the authentication flow
5. Create your first course
6. Set up payment processing
7. Deploy to production

Happy learning! 🎓