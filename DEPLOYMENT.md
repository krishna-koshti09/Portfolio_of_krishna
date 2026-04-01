# Deployment Guide

## Prerequisites

- Node.js installed
- Git repository
- Gmail account (for contact form)
- Hosting accounts (Vercel/Netlify for frontend, Railway/Heroku for backend)

## Step-by-Step Deployment

### Part 1: Backend Deployment (Railway)

1. **Create Railway Account**
   - Go to railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Settings**
   - Set root directory: `server`
   - Add environment variables:
     ```
     PORT=5000
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASS=your-app-password
     ```

4. **Deploy**
   - Railway will automatically deploy
   - Copy the generated URL (e.g., `https://your-app.railway.app`)

### Part 2: Frontend Deployment (Vercel)

1. **Update API Endpoint**
   
   Edit `src/components/Contact.jsx`:
   ```javascript
   const response = await fetch('https://your-backend-url.railway.app/api/contact', {
   ```

2. **Push Changes to GitHub**
   ```bash
   git add .
   git commit -m "Update API endpoint"
   git push
   ```

3. **Deploy to Vercel**
   - Go to vercel.com
   - Click "Import Project"
   - Select your GitHub repository
   - Configure:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click "Deploy"

4. **Custom Domain (Optional)**
   - Go to project settings
   - Add your custom domain
   - Update DNS records as instructed

### Alternative: Netlify Deployment

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop `dist` folder to netlify.com/drop
   - Or use Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy --prod
     ```

### Alternative: Heroku Backend Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd server
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASS=your-app-password
   ```

5. **Deploy**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

## Post-Deployment Checklist

### Testing
- [ ] Visit deployed frontend URL
- [ ] Test all navigation links
- [ ] Test contact form submission
- [ ] Check responsive design on mobile
- [ ] Verify all animations work
- [ ] Test download resume button
- [ ] Check external links (LinkedIn, GitHub)

### Performance
- [ ] Run Lighthouse audit
- [ ] Check page load speed
- [ ] Verify images are optimized
- [ ] Test on different browsers
- [ ] Check mobile performance

### SEO
- [ ] Verify meta tags are present
- [ ] Check page title
- [ ] Test social media preview
- [ ] Submit sitemap to Google
- [ ] Add to Google Search Console

### Security
- [ ] Verify environment variables are set
- [ ] Check CORS configuration
- [ ] Test form validation
- [ ] Ensure HTTPS is enabled
- [ ] Review error handling

## Monitoring

### Frontend Monitoring
- Use Vercel Analytics
- Set up error tracking (Sentry)
- Monitor Core Web Vitals

### Backend Monitoring
- Check Railway logs
- Monitor API response times
- Set up uptime monitoring

## Maintenance

### Regular Updates
- Update dependencies monthly
- Review and respond to contact form submissions
- Update projects section with new work
- Refresh resume periodically
- Update skills as you learn new technologies

### Backup
- Keep local copy of all code
- Backup environment variables
- Save deployment configurations
- Document any custom settings

## Troubleshooting

### Contact Form Not Working
1. Check backend logs in Railway
2. Verify environment variables
3. Test API endpoint directly
4. Check CORS settings
5. Verify Gmail app password

### Build Failures
1. Check Node.js version compatibility
2. Clear cache and rebuild
3. Verify all dependencies are installed
4. Check for syntax errors
5. Review build logs

### Performance Issues
1. Optimize images
2. Enable compression
3. Use CDN for assets
4. Minimize JavaScript bundle
5. Enable caching

### SSL/HTTPS Issues
1. Verify domain configuration
2. Check DNS settings
3. Wait for SSL certificate provisioning
4. Contact hosting support if needed

## Cost Optimization

### Free Tier Limits
- **Vercel**: Unlimited personal projects
- **Railway**: $5 free credit monthly
- **Netlify**: 100GB bandwidth/month
- **Heroku**: Free tier discontinued (use Railway instead)

### Tips to Stay Free
- Optimize images to reduce bandwidth
- Use efficient code to reduce compute time
- Monitor usage regularly
- Consider serverless functions for backend

## Scaling

### When to Scale
- High traffic volume
- Slow response times
- Form submission delays
- Resource limitations

### Scaling Options
1. Upgrade hosting plan
2. Add CDN
3. Implement caching
4. Optimize database queries
5. Use load balancing

## Support Resources

- **Vercel Docs**: vercel.com/docs
- **Railway Docs**: docs.railway.app
- **Netlify Docs**: docs.netlify.com
- **Heroku Docs**: devcenter.heroku.com

## Final Notes

- Keep your repository private if it contains sensitive information
- Use environment variables for all secrets
- Document any custom configurations
- Maintain a changelog for updates
- Consider setting up CI/CD for automated deployments
