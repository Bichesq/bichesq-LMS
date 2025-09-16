# LMS - Learning Management System

A comprehensive learning management system built with Next.js, Express.js, and Supabase.

## Features

- User authentication with Supabase
- Course catalog and detail pages
- Responsive design with Tailwind CSS
- TypeScript for type safety

## Setup

### Prerequisites

- Node.js
- Supabase account

### Installation

1. Clone the repository
2. cd lms

#### Frontend

1. cd frontend
2. npm install
3. Create .env.local:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```
4. npm run dev

#### Backend

1. cd backend
2. npm install
3. Create .env:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_anon_key
   ```
4. npm run dev

#### Supabase

1. Create a new project in Supabase
2. Go to the SQL Editor in your Supabase dashboard
3. Copy and paste the contents of `shared/supabase-schema.sql`
4. Run the SQL to create all tables and policies
5. Configure auth settings (enable email/password authentication)
6. **Create test users** by running: `cd shared && node create-test-users.js`

## Deployment

- Frontend: Deploy to Vercel
- Backend: Deploy to Heroku or similar
- Database: Supabase handles it

## Technologies

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: Express.js, TypeScript
- Database: Supabase (Postgres)
- Auth: Supabase Auth

## Test Credentials

After setting up Supabase and running the schema, create the test users by running:

```bash
cd shared && node create-test-users.js
```

This will create the following test users:

- **Student**: `student@lms.com` / `password123` (role: student)
- **Instructor**: `instructor@lms.com` / `password123` (role: instructor)
- **Admin**: `admin@lms.com` / `password123` (role: admin)

**Important**: Make sure you run the database schema first before creating test users, otherwise the script will fail because the `users` table won't exist yet.

## Troubleshooting

### "Failed to fetch" Error

If you encounter a "Failed to fetch" error during login:

1. **Check Network Connection**: Ensure you have internet connectivity
2. **Verify Supabase Configuration**:
   - Check that `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set in `frontend/.env`
   - Verify the Supabase project exists and is active
3. **Check Browser Console**: Open browser dev tools and check for detailed error messages
4. **CORS Issues**: Ensure your Supabase project allows requests from your domain
5. **Supabase Status**: Check https://status.supabase.com for any service outages

### Database Connection Issues

If the backend can't connect to Supabase:

1. Verify `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `backend/.env`
2. Ensure the database schema has been created
3. Check Supabase project permissions

### Port Configuration

Make sure the frontend is configured to call the correct backend port:
- Backend runs on port 5000
- Frontend should have `NEXT_PUBLIC_API_BASE=http://localhost:5000/api`

This provides a solid foundation for the LMS with complete dashboards for all user roles. Additional features like video player, payments, etc., can be added as needed.