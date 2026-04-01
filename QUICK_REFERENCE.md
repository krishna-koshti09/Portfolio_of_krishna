# Quick Reference Guide

## Essential Commands

### Development
```bash
npm install              # Install frontend dependencies
cd server && npm install # Install backend dependencies
npm run dev             # Start frontend (port 3000)
npm run server          # Start backend (port 5000)
npm run build           # Build for production
```

### File Locations

**Update Contact Info**: `src/components/Contact.jsx`
**Update Projects**: `src/components/Projects.jsx`
**Update Skills**: `src/components/Skills.jsx`
**Update About**: `src/components/About.jsx`
**Change Colors**: `src/styles/global.css`
**Replace Resume**: `public/resume.pdf`
**Add Project Images**: `public/project-*.jpg`

### Environment Variables (.env)
```
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

### Important URLs

**Frontend Dev**: http://localhost:3000
**Backend Dev**: http://localhost:5000
**API Health Check**: http://localhost:5000/health
**Contact API**: http://localhost:5000/api/contact

### Common Customizations

#### Change Primary Color
Edit `src/styles/global.css`:
```css
--primary: #667eea;  /* Change this */
```

#### Update LinkedIn URL
Edit `src/components/Contact.jsx`:
```javascript
href="https://www.linkedin.com/in/your-profile/"
```

#### Add New Project
Edit `src/components/Projects.jsx` - Add to projects array:
```javascript
{
  title: 'Project Name',
  description: 'Description',
  image: '/project-image.jpg',
  tech: ['React', 'Node.js'],
  features: ['Feature 1', 'Feature 2'],
  github: 'https://github.com/...',
  demo: 'https://demo.com',
  status: 'completed'
}
```

#### Update Skills
Edit `src/components/Skills.jsx` - Modify skillCategories array

### Deployment Checklist

- [ ] Update API endpoint in Contact.jsx
- [ ] Replace placeholder images
- [ ] Add real resume PDF
- [ ] Update contact information
- [ ] Configure environment variables
- [ ] Test contact form
- [ ] Build production version
- [ ] Deploy backend first
- [ ] Deploy frontend second
- [ ] Test live site

### Troubleshooting

**Contact form not working?**
1. Check backend is running
2. Verify .env file exists
3. Check Gmail app password
4. Look at browser console
5. Check server logs

**Build failing?**
1. Delete node_modules
2. Run npm install
3. Check for syntax errors
4. Verify all imports

**Animations not smooth?**
1. Test in different browser
2. Check device performance
3. Reduce animation complexity

### Quick Fixes

**Reset Everything**:
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

**Clear Build Cache**:
```bash
rm -rf dist
npm run build
```

**Test Backend Only**:
```bash
cd server
node index.js
```

### File Size Limits

- Images: < 500KB each
- Resume PDF: < 2MB
- Total bundle: < 500KB

### Browser Testing

Test on:
- Chrome (desktop & mobile)
- Firefox
- Safari (desktop & mobile)
- Edge

### Performance Tips

1. Compress images before upload
2. Use WebP format when possible
3. Keep animations under 60fps
4. Minimize bundle size
5. Enable caching

### Security Reminders

- Never commit .env file
- Use app passwords for Gmail
- Keep dependencies updated
- Validate all form inputs
- Use HTTPS in production

### Support Resources

- **React Docs**: react.dev
- **Vite Docs**: vitejs.dev
- **Framer Motion**: framer.com/motion
- **Express Docs**: expressjs.com
- **Nodemailer**: nodemailer.com

### Contact for Issues

Check documentation first:
1. README.md
2. SETUP.md
3. DEPLOYMENT.md
4. FEATURES.md

### Version Info

**Current Version**: 1.0.0
**Last Updated**: February 27, 2025
**Node Version**: 18+
**React Version**: 18.2.0

---

Keep this guide handy for quick reference during development and deployment!
