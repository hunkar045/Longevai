# LongevAI - Deployment Guide

## Quick Start Deployment (5 minutes)

### Option 1: Deploy with Vercel (Recommended)

#### Step 1: Prepare Repository
```bash
cd longevai
git init
git add .
git commit -m "Initial commit: LongevAI app"
```

#### Step 2: Push to GitHub
```bash
git remote add origin https://github.com/yourusername/longevai.git
git branch -M main
git push -u origin main
```

#### Step 3: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Select the `longevai` repository
5. Vercel will auto-detect Next.js
6. Click "Deploy"

#### Step 4: Add Environment Variables
1. In Vercel dashboard, go to Settings → Environment Variables
2. Add:
   - Key: `NEXT_PUBLIC_GEMINI_API_KEY`
   - Value: Your Gemini API key
3. Redeploy

**Your app is now live!** 🚀

---

### Option 2: Deploy with Docker

#### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

ENV NODE_ENV=production
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build & Run Locally
```bash
docker build -t longevai .
docker run -p 3000:3000 -e NEXT_PUBLIC_GEMINI_API_KEY=your_key longevai
```

#### Deploy to Docker Hub
```bash
docker tag longevai yourusername/longevai
docker push yourusername/longevai
```

---

### Option 3: Self-Hosted Deployment

#### Prerequisites
- Ubuntu 20.04+ server
- Node.js 18+
- PM2 or systemd

#### Step 1: Connect to Server
```bash
ssh your_user@your_server_ip
```

#### Step 2: Setup Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 3: Clone Repository
```bash
cd /opt
git clone https://github.com/yourusername/longevai.git
cd longevai
```

#### Step 4: Install & Build
```bash
npm install
npm run build
```

#### Step 5: Setup Environment
```bash
cp .env.example .env.production.local
nano .env.production.local  # Edit with your Gemini API key
```

#### Step 6: Start with PM2
```bash
npm install -g pm2
pm2 start npm --name "longevai" -- start
pm2 startup
pm2 save
```

#### Step 7: Setup Nginx Reverse Proxy
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/longevai
```

**Add configuration:**
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Enable site:**
```bash
sudo ln -s /etc/nginx/sites-available/longevai /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 8: Setup SSL Certificate
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Environment Variables

### Required
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

### Optional
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=production
```

### Get Gemini API Key
1. Visit [ai.google.dev](https://ai.google.dev)
2. Click "Get API Key"
3. Create new project or select existing
4. Copy the API key
5. Add to environment variables

---

## Pre-Deployment Checklist

- [ ] All dependencies installed: `npm install`
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `tsc --noEmit`
- [ ] No console errors: `npm run dev`
- [ ] Environment variables configured
- [ ] Gemini API key valid and has quota
- [ ] All pages load and respond
- [ ] Navigation works correctly
- [ ] Forms submit successfully
- [ ] Chat endpoint responds
- [ ] Calculator shows results
- [ ] Simulator works end-to-end
- [ ] Responsive on mobile devices
- [ ] No broken links

---

## Production Optimization

### 1. Build Output
```bash
npm run build
```

Check the `.next/` folder size. Target: < 100MB

### 2. Analyze Bundle
```bash
npm install --save-dev @next/bundle-analyzer

# Add to next.config.ts:
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
export default withBundleAnalyzer({...})

# Run analysis:
ANALYZE=true npm run build
```

### 3. Enable Compression
```typescript
// next.config.ts
const nextConfig: NextConfig = {
  compress: true,
  // ... other config
}
```

### 4. Image Optimization
- All images should use Next.js `Image` component
- Optimize before uploading
- Use WebP format where possible

### 5. Cache Headers
```typescript
// next.config.ts
headers: async () => [
  {
    source: '/api/:path*',
    headers: [
      {
        key: 'Cache-Control',
        value: 'no-cache',
      },
    ],
  },
]
```

---

## Performance Monitoring

### Vercel Analytics (Built-in)
- Visit Vercel dashboard
- See real-time metrics
- Monitor Core Web Vitals

### Lighthouse Score
```bash
npm install -g lighthouse

lighthouse https://yourdomain.com --view
```

### Target Metrics
- FCP: < 1.5s
- LCP: < 2.5s
- CLS: < 0.1
- Lighthouse: 90+

---

## Troubleshooting Deployment

### Issue: Build Fails
**Solution:**
```bash
rm -rf node_modules .next
npm install
npm run build
```

### Issue: API Key Not Working
**Solution:**
1. Verify key in environment variables
2. Check Google AI quota
3. Ensure key is valid on [ai.google.dev](https://ai.google.dev)
4. Restart application

### Issue: Slow Performance
**Solution:**
1. Check bundle size with analyzer
2. Enable Vercel Analytics
3. Review Lighthouse report
4. Optimize images
5. Check database queries (if applicable)

### Issue: CORS Errors
**Solution:**
Ensure API endpoints set proper headers:
```typescript
headers: {
  'Access-Control-Allow-Origin': '*',
  'Content-Type': 'application/json',
}
```

---

## Rollback Procedure

### Vercel
1. Go to Deployments
2. Select previous deployment
3. Click "Promote to Production"

### Docker
```bash
docker run -p 3000:3000 -e NEXT_PUBLIC_GEMINI_API_KEY=key longevai:previous-tag
```

### Self-Hosted
```bash
git revert HEAD
npm install
npm run build
pm2 restart longevai
```

---

## Post-Deployment

### 1. Verify Deployment
```bash
# Visit your domain
https://yourdomain.com

# Check all pages load:
# / - Hero
# /dashboard - Dashboard
# /calculator - Calculator
# /coach - Coach
# /simulator - Simulator
```

### 2. Monitor Performance
- Set up Vercel alerts
- Monitor error rate
- Check API response times

### 3. Setup Monitoring
```bash
# Optional: Sentry for error tracking
npm install @sentry/nextjs

# Configure Sentry in next.config.ts
```

### 4. Setup CI/CD
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## Scaling Strategy

### Current (Single Instance)
- ✅ Suitable for < 10k MAU
- ✅ Vercel handles auto-scaling
- ✅ No database needed

### Future (Growth Phase)
- Add database (PostgreSQL/Firebase)
- Implement caching (Redis)
- Split into microservices
- Add load balancing

### Very Large Scale
- Kubernetes deployment
- Distributed caching
- CDN for static assets
- Rate limiting & throttling

---

## Maintenance

### Regular Tasks
- ✅ Monitor error rates (weekly)
- ✅ Check performance metrics (weekly)
- ✅ Update dependencies (monthly)
- ✅ Security audits (quarterly)
- ✅ Backup configuration (ongoing)

### Dependency Updates
```bash
npm outdated
npm update
npm audit fix
```

---

## Disaster Recovery

### Backup Strategy
- GitHub as source of truth
- Environment variables documented
- Export database (if applicable)

### Recovery Procedure
1. Clone latest from GitHub
2. Configure environment variables
3. Deploy to new instance
4. Verify functionality

**RTO (Recovery Time Objective)**: < 30 minutes

---

## Support

For deployment issues:
1. Check Vercel Logs
2. Review error messages
3. Consult ARCHITECTURE.md
4. Open GitHub issue

---

**Happy Deploying! 🚀**
