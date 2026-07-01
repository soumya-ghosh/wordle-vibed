# Deployment Guide

This guide will help you deploy your Wordle clone to Vercel or Netlify.

## Option 1: Deploy to Vercel (Recommended)

### Method A: Via Vercel Dashboard (Easiest)

1. Create a GitHub repository and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub

3. Click "Add New Project"

4. Import your GitHub repository

5. Vercel will auto-detect the Vite framework and configure everything automatically

6. Click "Deploy"

That's it! Your app will be live at `https://your-project-name.vercel.app`

### Method B: Via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel --prod
   ```

4. Follow the prompts and your site will be deployed

## Option 2: Deploy to Netlify

### Method A: Via Netlify Dashboard (Easiest)

1. Create a GitHub repository and push your code (same as Vercel method above)

2. Go to [netlify.com](https://netlify.com) and sign in

3. Click "Add new site" → "Import an existing project"

4. Connect to your GitHub repository

5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

6. Click "Deploy site"

Your app will be live at `https://your-site-name.netlify.app`

### Method B: Via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build your project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. Follow the prompts to create a new site or link to an existing one

### Method C: Drag & Drop (Simplest)

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)

3. Drag and drop the `dist` folder

4. Your site is instantly live!

## Custom Domain

Both Vercel and Netlify allow you to add custom domains:

### Vercel
1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### Netlify
1. Go to your site dashboard
2. Click "Domain settings"
3. Click "Add custom domain"
4. Update your DNS records as instructed

## Environment Variables

This app doesn't require any environment variables since it's fully static!

## Automatic Deployments

If you connected via GitHub:
- **Vercel**: Automatically deploys on every push to main branch
- **Netlify**: Automatically deploys on every push to main branch

## Testing Your Deployment

After deployment:

1. Visit your deployed URL
2. Create a custom Wordle from the home page
3. Copy the shareable URL
4. Open it in an incognito window to test
5. Play the game and verify all features work

## Troubleshooting

### Issue: Routes return 404 on refresh

**Solution**: The `vercel.json` file is already configured to handle SPA routing. Make sure it's included in your deployment.

### Issue: Assets not loading

**Solution**: Ensure the build completed successfully with `npm run build` before deploying.

### Issue: Game state not persisting

**Solution**: Check that localStorage is enabled in the browser. This is required for game state persistence.

## Cost

Both Vercel and Netlify offer generous free tiers:
- **Vercel Free**: 100GB bandwidth, unlimited sites
- **Netlify Free**: 100GB bandwidth, 300 build minutes

Your static Wordle clone will easily fit within these limits!

## Performance Tips

The app is already optimized, but here are some tips:
- Files are minified during build
- Tailwind CSS is tree-shaken (unused styles removed)
- Total bundle size is ~58KB gzipped
- Lighthouse score should be 95-100

Enjoy your deployed Wordle clone! 🎉

