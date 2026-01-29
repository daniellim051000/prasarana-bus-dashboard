# 🚀 Deployment Guide

This dashboard can be deployed to various platforms. Choose the one that fits your needs:

## Quick Deploy Options

### 1. Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/daniellim051000/prasarana-bus-dashboard)

**Or manually:**
```bash
npm install -g vercel
vercel
```

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

Configuration is already set in `vercel.json`.

### 2. Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/daniellim051000/prasarana-bus-dashboard)

**Or via Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

Configuration is already set in `netlify.toml`.

### 3. GitHub Pages

The repo includes a GitHub Actions workflow that automatically deploys to GitHub Pages on every push to `main`.

**To enable:**
1. Go to your repo Settings → Pages
2. Under "Build and deployment", select **GitHub Actions** as source
3. Push to `main` branch - deployment will happen automatically
4. Your site will be live at: `https://daniellim051000.github.io/prasarana-bus-dashboard/`

Note: You may need to update the `base` in `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  base: '/prasarana-bus-dashboard/', // Add this line
})
```

### 4. Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### 5. Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Static Site"
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`

### 6. Cloudflare Pages

```bash
npm install -g wrangler
wrangler pages deploy dist
```

Or connect via Cloudflare Dashboard:
1. Go to Pages → Create a project
2. Connect GitHub repo
3. Set build command: `npm run build`
4. Set output directory: `dist`

## Environment Variables

This project doesn't require any environment variables as it uses a public API.

## Custom Domain

After deployment, you can add a custom domain through your hosting provider's dashboard:

- **Vercel:** Project Settings → Domains
- **Netlify:** Site Settings → Domain Management
- **GitHub Pages:** Settings → Pages → Custom Domain

## Build Optimization

For production builds, Vite automatically:
- Minifies code
- Tree-shakes unused code
- Optimizes assets
- Generates source maps

Build output will be in the `dist/` directory.

## Performance Tips

- The app auto-refreshes every 30 seconds - this is optimal for the API
- Consider adding service workers for offline support
- Use CDN for better global performance (most platforms do this automatically)

## Monitoring

After deployment, monitor:
- API response times (Malaysia Data Gov API)
- Bundle size (should be ~200-300KB gzipped)
- Lighthouse scores (aim for 90+)

## Troubleshooting

### Build fails with "command not found"
Make sure `package.json` has the correct build script:
```json
"scripts": {
  "build": "vite build"
}
```

### Page shows blank after deployment
Check if you need to set a `base` path in `vite.config.js` (for GitHub Pages or subdirectory deployments)

### CORS issues
The API (api.data.gov.my) already has CORS enabled, but if you face issues, consider adding a proxy in your hosting platform's config.

## Cost

All recommended platforms have generous free tiers:
- **Vercel:** 100GB bandwidth/month free
- **Netlify:** 100GB bandwidth/month free
- **GitHub Pages:** Free for public repos
- **Cloudflare Pages:** Unlimited bandwidth free

Perfect for this project! 🎉
