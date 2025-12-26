# Deployment Guide

This guide covers deploying the SIH2025 project to Vercel.

## Prerequisites

- A Vercel account ([sign up here](https://vercel.com/signup))
- GitHub/GitLab/Bitbucket repository with your code
- Backend API URL (if deploying backend separately)

## Frontend Deployment on Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Connect your repository:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your Git repository

2. **Configure the project:**
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `frontend`
   - **Build Command:** `pnpm --filter @sih2025/frontend build` (or leave default)
   - **Output Directory:** `.next` (auto-detected)
   - **Install Command:** `pnpm install`

3. **Set Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add the following:
     - `NEXT_PUBLIC_API_URL`: Your backend API URL (e.g., `https://your-backend.vercel.app` or `https://your-backend.railway.app`)
     - Add any other environment variables your app needs

4. **Deploy:**
   - Click "Deploy"
   - Vercel will automatically build and deploy your frontend

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project or create new
   - Set root directory to `frontend`
   - Confirm build settings

4. **Set Environment Variables:**
   ```bash
   vercel env add NEXT_PUBLIC_API_URL
   ```

5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

## Backend Deployment

The backend needs to be deployed separately. Options:

### Option 1: Deploy Backend to Vercel (Serverless Functions)

Convert your Express backend to Vercel serverless functions. This requires refactoring.

### Option 2: Deploy Backend to Railway/Render/Fly.io

1. **Railway:**
   - Connect your repository
   - Set root directory to `backend`
   - Add environment variables (database URL, API keys, etc.)
   - Deploy

2. **Render:**
   - Create a new Web Service
   - Set root directory to `backend`
   - Build command: `pnpm install && pnpm build`
   - Start command: `pnpm start`
   - Add environment variables

3. **Fly.io:**
   - Install flyctl: `curl -L https://fly.io/install.sh | sh`
   - Create app: `fly launch`
   - Deploy: `fly deploy`

### Environment Variables for Backend

Make sure to set these in your backend deployment:
- `PORT`: Server port (usually auto-set by platform)
- `DATABASE_URL`: PostgreSQL connection string
- `GOOGLE_AI_API_KEY`: Google Generative AI API key (if using)
- Any other API keys or secrets your backend needs

## Post-Deployment

1. **Update Frontend API URL:**
   - After backend is deployed, update `NEXT_PUBLIC_API_URL` in Vercel environment variables
   - Redeploy frontend if needed

2. **Test the deployment:**
   - Visit your Vercel deployment URL
   - Test all features
   - Check browser console for errors

3. **Set up custom domain (optional):**
   - In Vercel project settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

## Troubleshooting

### Build Failures

- **pnpm not found:** Make sure `packageManager` is set in `package.json` (already set to `pnpm@10.17.1`)
- **Build timeout:** Increase build timeout in Vercel settings
- **Memory issues:** Upgrade Vercel plan or optimize build

### Runtime Errors

- **API connection errors:** Check `NEXT_PUBLIC_API_URL` is set correctly
- **CORS errors:** Ensure backend CORS is configured for your frontend domain
- **Environment variables:** Verify all required env vars are set in Vercel

### Monorepo Issues

- If Vercel doesn't detect the monorepo correctly:
  - Explicitly set root directory to `frontend`
  - Use `pnpm --filter @sih2025/frontend` in build commands
  - Ensure `pnpm-workspace.yaml` is in root

## Continuous Deployment

Vercel automatically deploys on every push to your main branch. For other branches, it creates preview deployments.

- **Production:** Deploys from `main` or `master` branch
- **Preview:** Deploys from other branches and pull requests
- **Manual:** Use Vercel CLI or dashboard to trigger deployments

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

