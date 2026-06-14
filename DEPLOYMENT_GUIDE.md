# Prajwal's Professional Portfolio - Deployment Guide

## ✅ What's Been Completed

### 1. **Professional Redesign**
- Modern, polished UI with smooth animations and hover effects
- Responsive design for all devices (mobile, tablet, desktop)
- Professional gradient backgrounds and color scheme
- Enhanced button styles with animations
- Improved card designs with 3D effects

### 2. **Experience Section**
- Pre-populated with your two roles:
  - **Frontend Developer** (Jan 2024 - Feb 2026)
  - **Data Analyst** (Jan 2026 - Jun 2026)
- Simplified to focus on experience letters (no JSON import/export)
- Timeline view with deletable entries
- Print offer/experience letter functionality
- Add new experience entries anytime via the form

### 3. **Projects Section**
- 6 professional frontend projects:
  1. Professional Portfolio
  2. E-commerce Store
  3. Analytics Dashboard
  4. Task Management App
  5. Real-time Weather App
  6. Social Media Platform
- Each project shows:
  - Technology tags (React, Node.js, etc.)
  - Description and features
  - "View Project" and "GitHub Code" buttons
  - Beautiful hover animations

### 4. **Skills Section**
- Displays your skills:
  - HTML, CSS, JavaScript, React
  - SQL, Power BI, Tableau, Excel
  - Git
- Hover animations for interactivity

### 5. **Pages Included**
- ✅ Home (index.html) - Hero section, About, Services, Skills, Projects
- ✅ About (about.html) - Professional background and strengths
- ✅ Experience (experience.html) - Career timeline and documents
- ✅ Education (education.html) - Academic background
- ✅ Certificates (certificate.html) - Certifications gallery
- ✅ Services:
  - Frontend Development
  - Graphic Design
- ✅ Projects:
  - Blockchain Drugs Detection
  - CodingShirt E-commerce
  - YouTube Summarizer
- ✅ Contact (contact.html) - Contact form with email/phone details

### 6. **Mobile Responsive**
- ✅ Responsive Bootstrap navbar (collapses on mobile)
- ✅ Optimized layouts for all screen sizes
- ✅ Touch-friendly buttons and spacing
- ✅ Responsive typography and images

---

## 🚀 Quick Start - Local Testing

### Step 1: Navigate to Project Directory
```bash
cd C:\Users\ASUS\Downloads\Prajwal-Portfolio-main\Prajwal-Portfolio-main
```

### Step 2: Start Local Server
```bash
python -m http.server 8000
```

### Step 3: Open in Browser
```
http://localhost:8000
```

### Step 4: Test All Pages
- Homepage: Click on all navigation links
- Experience: Add/delete entries, test print buttons
- Contact: Fill form (configure endpoint in assests/data/site.json)
- Mobile: Use DevTools (F12) → Toggle Device Toolbar to test responsive design

---

## 📦 Deploy to GitHub Pages

### Step 1: Initialize Git Repository
```bash
git init
git add .
git commit -m "Professional portfolio - responsive design with experience manager"
```

### Step 2: Create GitHub Repository
1. Go to https://github.com/new
2. Create repository named: `portfolio` (or your-name.github.io for custom domain)
3. Copy the repository URL

### Step 3: Push to GitHub
```bash
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to repository Settings → Pages
2. Select `main` branch as source
3. Click Save
4. Your site will be live at: `https://yourusername.github.io/portfolio`

### Deploy via GitHub Actions (automatic)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. It publishes the repository root to the `gh-pages` branch whenever you push to `main`.

Quick steps:

1. Push your repository to GitHub `main` branch.
2. Ensure the `GITHUB_TOKEN` secret is available (this is provided automatically by GitHub Actions).
3. The workflow runs on push and publishes to the `gh-pages` branch. After the first run, enable Pages in repository Settings → Pages and select the `gh-pages` branch if not configured automatically.

If you prefer manual publishing, use the Pages UI in repository Settings.

---

## 🔧 Configuration

### Contact Form Setup
To enable the contact form, update `assests/data/site.json`:

```json
{
  "contactEndpoint": "https://formspree.io/f/YOUR_FORM_ID"
}
```

Get your Formspree ID at: https://formspree.io

### Add Your Own Projects
Edit `assests/js/projects.js` and update the DEFAULT_PROJECTS array with your projects. Each project should have:
- `id`: Unique identifier
- `title`: Project name
- `description`: What it does
- `image`: Path to screenshot
- `tags`: Technologies used
- `link`: Link to project page
- `github`: GitHub repository link

### Update Experience
Experience entries are pre-populated but you can:
1. Click "Add Experience" on experience.html
2. Fill in company, role, dates, location
3. (Optional) Upload offer/experience letter PDFs
4. Click "Save Experience"

---

## 📱 Mobile Testing Checklist

- [ ] Test navbar collapse on mobile (hamburger menu)
- [ ] Verify hero section responsive scaling
- [ ] Check project cards stack properly on small screens
- [ ] Test touch-friendly button sizes
- [ ] Verify form inputs are readable on mobile
- [ ] Check images scale correctly
- [ ] Test experience timeline on mobile

---

## 🎨 Customization Tips

### Change Color Scheme
Edit `assests/css/styles.css`:
- Primary color: `#00e0ff` (cyan)
- Secondary: `#00a5ff` (blue)
- Background: `#021024` (dark navy)

### Update Social Media Links
Edit `index.html` hero section:
```html
<a href="your-twitter-url" class="social-icon">
  <i class="bi bi-twitter"></i>
</a>
```

### Add Navigation Links
Edit `partials/header.html` navbar

---

## 📋 Performance Notes

- All assets are optimized for fast loading
- Uses Bootstrap CDN for minimal bundle size
- Responsive images with proper scaling
- Smooth CSS transitions (no heavy animations)
- LocalStorage for experience management (offline-capable)

---

## ✨ Features Highlighted

### For Recruiters:
- ✅ Clean, professional design
- ✅ Easy navigation
- ✅ Clear experience timeline
- ✅ Skills showcase
- ✅ Project portfolio with GitHub links
- ✅ Contact information prominently displayed
- ✅ Certificate gallery
- ✅ Responsive on all devices

### For Visitors:
- ✅ Smooth scrolling
- ✅ Interactive hover effects
- ✅ Mobile-friendly
- ✅ Fast loading
- ✅ Easy contact form
- ✅ Social media links
- ✅ Printable documents

---

## 🆘 Troubleshooting

**Projects not showing?**
- Check `assests/data/projects.json` exists
- Check browser console (F12) for errors

**Navbar not collapsing on mobile?**
- Ensure Bootstrap JS is loaded (check in browser DevTools)
- Clear browser cache

**Experience not saving?**
- Check browser localStorage is enabled
- Try adding entry again

**Contact form not working?**
- Verify Formspree endpoint in `assests/data/site.json`
- Test in browser console: check CORS errors

---

## 📞 Support Links

- Bootstrap Docs: https://getbootstrap.com/docs
- Formspree: https://formspree.io
- GitHub Pages: https://pages.github.com
- Icons: https://icons.getbootstrap.com

---

## 🎯 Next Steps After Deployment

1. ✅ Test on actual mobile devices (not just DevTools)
2. ✅ Share with friends/mentors for feedback
3. ✅ Add real project links (replace # with actual URLs)
4. ✅ Configure contact form endpoint
5. ✅ Monitor site analytics
6. ✅ Update with new projects as you build them
7. ✅ Keep GitHub updated with latest portfolio changes

---

**Created:** May 31, 2026  
**Status:** Ready for Deployment ✅

Good luck with your portfolio! 🚀
