# 🚀 Deployment Guide

Complete guide to deploy your portfolio website to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] All personal information updated
- [ ] Projects added and links verified
- [ ] Contact form configured
- [ ] Tested on desktop, tablet, and mobile
- [ ] Dark mode tested
- [ ] All links working (internal and external)
- [ ] SEO meta tags updated in `index.html`
- [ ] No console errors in DevTools
- [ ] Built project: `npm run build` runs successfully

## 🚀 Deployment Options

### 1️⃣ Vercel (Recommended - Free & Easy)

**Best for**: Optimal performance, auto-deployments, free tier

**Steps:**

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub (recommended)

2. **Deploy from GitHub**
   ```bash
   # Push your code to GitHub
   git add .
   git commit -m "Initial portfolio"
   git push origin main
   ```

3. **Import Project in Vercel**
   - Go to vercel.com dashboard
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configuration (Auto-detected)**
   - Framework: Vite ✓ (auto-detected)
   - Build Command: `npm run build` ✓ (auto-fills)
   - Output Directory: `dist` ✓ (auto-fills)
   - Environment Variables: Add any from `.env.example`

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2 minutes)
   - Your site is live!

**Custom Domain:**
- Domains > Add Domain
- Follow DNS configuration
- Cost: $12/year or bring your own

**Env Variables (if needed):**
- Settings > Environment Variables
- Add `VITE_FORMSPREE_ID` and other variables

---

### 2️⃣ Netlify (Free & Easy Alternative)

**Best for**: Simple deployment, free tier, good support

**Steps:**

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Click "Sign up with GitHub"

3. **Connect Repository**
   - Click "New site from Git"
   - Select your GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

4. **Wait for Deployment**
   - Initial build takes ~3-5 minutes
   - You get a temporary URL
   - Deploy successful! 🎉

**Custom Domain:**
- Domain settings > Add custom domain
- Update your domain registrar's nameservers
- Free SSL certificate (auto)

**Env Variables:**
- Site settings > Build & deploy > Environment
- Add from `.env.example`

---

### 3️⃣ GitHub Pages (Free but Limited)

**Best for**: Simple projects, free tier

**Prerequisites:**
- GitHub account
- Public repository

**Steps:**

1. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/portfolio",
     // ... rest of package.json
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Update package.json scripts**
   ```json
   {
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "preview": "vite preview",
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub**
   - Go to repository Settings
   - Pages section
   - Set source to `gh-pages` branch
   - Wait for deployment

**Notes:**
- URL format: `yourusername.github.io/portfolio`
- Takes ~5-10 minutes after deploy
- No custom apex domain (must use subdomain)

---

### 4️⃣ AWS Amplify (Professional Grade)

**Best for**: Advanced users, scalability

**Steps:**

1. **Sign up for AWS**
   - Go to [aws.amazon.com](https://aws.amazon.com)
   - Free tier available

2. **Install AWS CLI**
   ```bash
   npm install -g @aws-amplify/cli
   ```

3. **Initialize Amplify**
   ```bash
   amplify init
   ```

4. **Add hosting**
   ```bash
   amplify add hosting
   # Choose: Hosting with Amplify Console
   ```

5. **Deploy**
   ```bash
   amplify publish
   ```

---

### 5️⃣ Heroku (Legacy - Phasing Out)

**Note**: Heroku discontinued free tier. Consider alternatives above.

---

## 🌍 Custom Domain Setup

### For Any Hosting Provider

1. **Get a Domain**
   - [namecheap.com](https://namecheap.com) (~$3/year)
   - [godaddy.com](https://godaddy.com)
   - [google.com/domains](https://domains.google)

2. **Point to Hosting**
   - For Vercel: Add domain in project settings
   - For Netlify: Add domain in site settings
   - For GitHub Pages: Update `gh-pages` branch

3. **DNS Configuration**
   - Each provider has different DNS records
   - Usually takes 24-48 hours to propagate
   - Check with `nslookup` tool

**Example (Vercel + Namecheap):**
```
Namecheap DNS Settings:
Type: CNAME
Name: @
Value: cname.vercel-dns.com
```

---

## 📊 Performance Optimization

### Pre-Deployment Optimization

1. **Build and Check Size**
   ```bash
   npm run build
   cd dist
   du -sh *  # Check file sizes
   ```

2. **Optimize Images**
   - Use appropriate image formats
   - Compress images before adding
   - Consider WebP format

3. **Enable Compression**
   - Gzip compression (auto on most hosts)
   - Brotli compression (supported by Vercel/Netlify)

4. **Code Splitting**
   - Vite auto-splits your code
   - Already optimized!

### After Deployment

```bash
# Test performance
curl -I https://your-portfolio.com

# Check Lighthouse score
# Opens DevTools in Chrome > Lighthouse > Generate report
```

---

## 🔐 Security Checklist

- [ ] HTTPS enabled (auto on all modern platforms)
- [ ] No API keys in code
- [ ] Environment variables used for secrets
- [ ] No console errors or warnings
- [ ] Content Security Policy headers
- [ ] Regular security updates for dependencies

---

## 🆘 Troubleshooting

### Issue: Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### Issue: Blank Page After Deploy

- Check browser console for errors
- Verify build output in `dist` folder
- Check environment variables
- Test locally: `npm run preview`

### Issue: CSS Not Loading

- Check CSS imports in files
- Verify Tailwind configuration
- Clear browser cache (Ctrl + Shift + Delete)

### Issue: Images Not Showing

- Check image paths (should be relative)
- Verify build includes images
- Check file extensions

### Issue: Custom Domain Not Working

- Wait 24-48 hours for DNS propagation
- Check DNS records are correct
- Verify domain registrar settings

---

## 📈 Post-Deployment

### Monitor Your Site

1. **Set Up Analytics**
   - Google Analytics (free)
   - Vercel Insights (free tier)

2. **Monitor Performance**
   - Vercel Analytics
   - Netlify Analytics

3. **Set Up Alerts**
   - Uptime monitoring
   - Error tracking

### Maintenance

- Update dependencies monthly
- Monitor security advisories
- Update content regularly
- Test links quarterly
- Back up your code on GitHub

---

## 🎯 Popular Hosting Comparison

| Platform | Cost | Ease | Performance | Custom Domain |
|----------|------|------|-------------|---------------|
| Vercel | Free | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free subdomain |
| Netlify | Free | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free |
| GitHub Pages | Free | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Paid only |
| AWS Amplify | Free tier | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Paid |

**Recommendation**: Start with **Vercel** or **Netlify** - both are free, fast, and easy!

---

## 📝 Quick Deploy Commands

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run deploy
```

---

## 🚀 You're Deployed! 🎉

Your portfolio is now live on the internet!

### Share Your Portfolio

- [ ] Share on LinkedIn
- [ ] Add to GitHub profile
- [ ] Update resume with URL
- [ ] Share with friends/colleagues
- [ ] Post on social media

---

## 📞 Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [GitHub Pages Guide](https://pages.github.com)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)

---

Last Updated: February 2024
