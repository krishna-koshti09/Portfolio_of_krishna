# 🚀 Get Started in 5 Minutes

## Step 1: Install Dependencies (2 minutes)

Open your terminal and run:

```bash
npm install
```

Then install backend dependencies:

```bash
cd server
npm install
cd ..
```

## Step 2: Setup Email (1 minute)

1. Create a file named `.env` in the root folder
2. Add these lines (replace with your info):

```
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

**Getting Gmail App Password**:
- Go to Google Account → Security → 2-Step Verification → App passwords
- Generate password for "Mail"
- Copy the 16-character password

## Step 3: Start Development Servers (1 minute)

Open TWO terminal windows:

**Terminal 1** (Frontend):
```bash
npm run dev
```

**Terminal 2** (Backend):
```bash
npm run server
```

## Step 4: Open in Browser (30 seconds)

Visit: **http://localhost:3000**

## Step 5: Customize (30 seconds)

Quick customizations you can make right now:

1. **Replace Resume**: Drop your PDF in `public/resume.pdf`
2. **Add Project Images**: Add images to `public/` folder
3. **Update Contact**: Edit `src/components/Contact.jsx`

## 🎉 That's It!

Your portfolio is now running locally!

## Next Steps

### Immediate Customizations
- [ ] Update contact information
- [ ] Replace project images
- [ ] Add your resume
- [ ] Update LinkedIn URL
- [ ] Modify about section

### Before Deployment
- [ ] Test contact form
- [ ] Check all links work
- [ ] Test on mobile device
- [ ] Optimize images
- [ ] Review all content

### Deploy to Production
See **DEPLOYMENT.md** for detailed deployment instructions.

## Need Help?

- **Setup Issues**: Check SETUP.md
- **Deployment**: Check DEPLOYMENT.md
- **Features**: Check FEATURES.md
- **Quick Fixes**: Check QUICK_REFERENCE.md

## Common First-Time Issues

### "Cannot find module" error
```bash
npm install
cd server && npm install
```

### Contact form not working
- Make sure backend server is running
- Check .env file exists and has correct values
- Verify Gmail app password is correct

### Port already in use
- Close other applications using port 3000 or 5000
- Or change port in vite.config.js and server/index.js

## What You Get

✅ Modern portfolio website
✅ Smooth animations
✅ Working contact form
✅ Responsive design
✅ SEO optimized
✅ Production ready
✅ Easy to customize

## File Structure Overview

```
portfolio/
├── src/               # Frontend React code
│   ├── components/    # React components
│   ├── styles/        # CSS files
│   └── hooks/         # Custom hooks
├── server/            # Backend Node.js code
├── public/            # Static files (images, resume)
└── docs/              # Documentation
```

## Key Files to Edit

| File | Purpose |
|------|---------|
| `src/components/Contact.jsx` | Contact info & form |
| `src/components/Projects.jsx` | Your projects |
| `src/components/Skills.jsx` | Your skills |
| `src/components/About.jsx` | About section |
| `public/resume.pdf` | Your resume |
| `public/project-*.jpg` | Project images |

## Development Tips

1. **Save files** to see changes instantly (hot reload)
2. **Check browser console** for errors
3. **Test on mobile** using browser dev tools
4. **Keep both servers running** while developing

## Ready to Deploy?

When you're happy with your portfolio:

1. Build production version: `npm run build`
2. Deploy backend to Railway (free)
3. Deploy frontend to Vercel (free)
4. Update API endpoint
5. Test live site

Full deployment guide: **DEPLOYMENT.md**

---

**Questions?** Check the documentation files or review the code comments.

**Happy coding! 🎨✨**
