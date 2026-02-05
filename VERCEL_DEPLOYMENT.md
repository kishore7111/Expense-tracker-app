# Vercel Deployment Guide

This guide will help you deploy the Expense Tracker application to Vercel.

## Prerequisites

1. A [Vercel account](https://vercel.com/signup)
2. A [Firebase project](https://console.firebase.google.com/) with:
   - Authentication enabled (Email/Password provider)
   - Firestore database created
   - Firestore security rules deployed (from `firestore.rules`)
3. A [Google AI API Key](https://makersuite.google.com/app/apikey) for Gemini

## Step 1: Prepare Your Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable **Authentication** → **Email/Password** sign-in method
4. Create a **Firestore Database** in production mode
5. Deploy the security rules from `firestore.rules`:
   - Go to Firestore → Rules
   - Copy the contents of `firestore.rules` from this project
   - Paste and publish the rules
6. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll to "Your apps" section
   - Copy the Firebase configuration values

## Step 2: Get Your Google AI API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key for the Gemini API
3. Copy the API key

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your Git repository
5. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
6. Add Environment Variables:
   - Click "Environment Variables"
   - Add the following variables:
     ```
     NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
     NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
     GOOGLE_API_KEY=your_google_ai_api_key
     ```
7. Click "Deploy"

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from the project directory:
   ```bash
   vercel
   ```

4. Follow the prompts and add environment variables when asked

5. For production deployment:
   ```bash
   vercel --prod
   ```

## Step 4: Configure Environment Variables in Vercel

If you didn't add environment variables during deployment:

1. Go to your project in Vercel Dashboard
2. Navigate to Settings → Environment Variables
3. Add all the required environment variables listed above
4. Make sure to add them for all environments (Production, Preview, Development)
5. Redeploy your application for changes to take effect

## Step 5: Verify Deployment

1. Visit your deployed URL (provided by Vercel)
2. Test the following:
   - Sign up with a new account
   - Log in
   - Add an expense
   - Check if AI categorization works
   - Generate a financial summary

## Troubleshooting

### Build Fails

- **Error**: TypeScript errors
  - **Solution**: Run `npm run typecheck` locally to identify and fix TypeScript errors

- **Error**: Missing environment variables
  - **Solution**: Ensure all environment variables are set in Vercel dashboard

### Runtime Errors

- **Error**: Firebase authentication not working
  - **Solution**: 
    - Verify Firebase configuration is correct
    - Check that Email/Password authentication is enabled in Firebase Console
    - Add your Vercel domain to Firebase authorized domains (Authentication → Settings → Authorized domains)

- **Error**: AI features not working
  - **Solution**: 
    - Verify `GOOGLE_API_KEY` is set correctly
    - Check API key has access to Gemini API
    - Review server logs in Vercel dashboard

### Firestore Permission Errors

- **Error**: "Missing or insufficient permissions"
  - **Solution**: 
    - Ensure Firestore security rules are deployed correctly
    - Check that rules allow authenticated users to read/write their own data
    - Review the `firestore.rules` file

## Important Notes

1. **Environment Variables**: Never commit `.env.local` or `.env` files to Git. Use `.env.example` as a template.

2. **Firebase Authorized Domains**: Add your Vercel domain (e.g., `your-app.vercel.app`) to Firebase authorized domains:
   - Firebase Console → Authentication → Settings → Authorized domains
   - Add your production domain

3. **API Keys**: Keep your API keys secure. Use Vercel's environment variables feature.

4. **Genkit Development**: The Genkit UI (`npm run genkit:dev`) is for local development only. In production, AI flows are called via server actions.

5. **Costs**: Be aware of:
   - Firebase free tier limits
   - Google AI API usage costs
   - Vercel bandwidth and build minutes

## Local Development

To run the project locally:

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. (Optional) Run with Genkit UI for AI flow debugging:
   ```bash
   npm run dev:with-genkit
   ```
   Then visit http://localhost:4000 for Genkit UI

## Support

For issues or questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Firebase documentation](https://firebase.google.com/docs)
- Check [Vercel documentation](https://vercel.com/docs)
- Review [Genkit documentation](https://firebase.google.com/docs/genkit)
