# Portfolio Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

### 3. Gmail Setup for Contact Form

To enable the contact form to send emails:

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password:
   - Go to Security → 2-Step Verification → App passwords
   - Select "Mail" and your device
   - Copy the generated 16-character password
4. Use this app password in your `.env` file

### 4. Run Development Servers

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
npm run server
```

The frontend will run on `http://localhost:3000`
The backend will run on `http://localhost:5000`

## Customization

### Update Personal Information

1. **Contact Details** - `src/components/Contact.jsx`
   - Update email and phone number
   - Update LinkedIn URL
   - Update GitHub URL

2. **Resume** - Replace `public/resume.pdf` with your actual resume

3. **Project Images** - Replace placeholder images in `public/`:
   - `project-zomato.jpg` - Your Zomato clone screenshot
   - `project-placeholder-1.jpg` - Future project 1
   - `project-placeholder-2.jpg` - Future project 2
   - `project-placeholder-3.jpg` - Future project 3

4. **Projects** - `src/components/Projects.jsx`
   - Update GitHub links
   - Update live demo links
   - Add more projects as needed

5. **Skills** - `src/components/Skills.jsx`
   - Adjust skill levels
   - Add or remove technologies

6. **About Section** - `src/components/About.jsx`
   - Update bio and description
   - Modify highlights

### Color Scheme

Edit `src/styles/global.css` to change colors:

```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --accent: #f093fb;
}
```

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Frontend (Netlify)

1. Build: `npm run build`
2. Publish directory: `dist`
3. Deploy

### Backend (Railway)

1. Create new project in Railway
2. Connect GitHub repository
3. Set root directory to `server`
4. Add environment variables
5. Deploy

### Backend (Heroku)

1. Create Heroku app
2. Set buildpacks to Node.js
3. Add environment variables
4. Deploy from GitHub

### Update API Endpoint

After deploying backend, update the API URL in `src/components/Contact.jsx`:

```javascript
const response = await fetch('YOUR_BACKEND_URL/api/contact', {
```

## Production Build

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## Troubleshooting

### Contact Form Not Working
- Check `.env` file configuration
- Verify Gmail app password is correct
- Ensure backend server is running
- Check CORS settings if deployed

### Animations Not Smooth
- Check browser performance
- Reduce animation complexity if needed
- Test on different devices

### Images Not Loading
- Verify image paths in `public/` folder
- Check file names match exactly
- Ensure images are optimized for web

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Optimize images before uploading
2. Use WebP format for better compression
3. Enable lazy loading for images
4. Minimize bundle size
5. Use production build for deployment

## Support

For issues or questions, refer to the documentation or create an issue on GitHub.
