# Vercel Deployment Guide

This guide will help you deploy the SIH2025 frontend to Vercel.

## Prerequisites

1. A Vercel account (sign up at [vercel.com](https://vercel.com))
2. Your project connected to a Git repository (GitHub, GitLab, or Bitbucket)
3. Backend API URL (if deploying backend separately)

## Frontend Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Import Project**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your Git repository
   - Vercel will auto-detect Next.js

2. **Configure Project Settings**
   - **Root Directory**: Set to `frontend`
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `pnpm --filter @sih2025/frontend build`
   - **Output Directory**: `.next` (default)
   - **Install Command**: `pnpm install`

3. **Environment Variables**
   Add the following environment variable:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
     - For local development: `http://localhost:3001`
     - For production: Your deployed backend URL (e.g., `https://your-backend.railway.app` or `https://your-backend.vercel.app`)

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your application

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_API_URL
   # Enter your backend API URL when prompted
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Backend Deployment

The backend is a separate Express.js application. You have several options:

### Option 1: Deploy Backend to Railway/Render/Fly.io

These platforms are better suited for long-running Node.js applications:

1. **Railway** (Recommended)
   - Go to [railway.app](https://railway.app)
   - Create new project from GitHub
   - Set root directory to `backend`
   - Add environment variables (database URL, API keys, etc.)
   - Deploy

2. **Render**
   - Go to [render.com](https://render.com)
   - Create new Web Service
   - Connect your repository
   - Set root directory to `backend`
   - Build command: `pnpm install && pnpm build`
   - Start command: `pnpm start`
   - Add environment variables

### Option 2: Convert Backend to Vercel Serverless Functions

This requires refactoring the Express app to use Vercel's serverless function format. This is more complex but allows everything on one platform.

## Environment Variables

### Frontend (Vercel)
- `NEXT_PUBLIC_API_URL`: Backend API URL

### Backend (Railway/Render/etc.)
- `PORT`: Server port (usually auto-set by platform)
- `DATABASE_URL`: PostgreSQL connection string
- `GOOGLE_AI_API_KEY`: Google Generative AI API key (if using)
- Any other environment variables your backend requires

## Post-Deployment

1. **Update Frontend API URL**
   - After deploying backend, update `NEXT_PUBLIC_API_URL` in Vercel dashboard
   - Redeploy frontend if needed

2. **Test the Application**
   - Visit your Vercel deployment URL
   - Test the chat functionality
   - Verify API connections

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain
   - Configure DNS as instructed

## Troubleshooting

### Build Failures
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (requires Node 20+)

### API Connection Issues
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS settings on backend
- Ensure backend is accessible from the internet

### Monorepo Issues
- Vercel should auto-detect the monorepo structure
- If not, explicitly set root directory to `frontend`
- Use `pnpm --filter` commands for workspace-specific builds

## Notes

- The `vercel.json` file in the root is configured for the frontend
- The backend should be deployed separately as it's a full Express application
- Make sure your backend CORS settings allow requests from your Vercel domain

