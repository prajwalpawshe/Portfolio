# 🎨 Prajwal's Professional Portfolio

A modern, responsive portfolio website showcasing **Frontend Development** and **Data Analytics** skills.

## 🌟 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Interactive UI** - Smooth animations, hover effects, and modern styling
- **Experience Manager** - Add/edit professional experience with document upload
- **Project Showcase** - 6 professional projects with GitHub links
- **Skills Display** - HTML, CSS, JavaScript, React, SQL, Power BI, Tableau, Excel
- **Contact Form** - Get in touch with email/phone and contact form
- **Certificates Gallery** - Display your achievements and certifications

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Framework:** Bootstrap 5
- **Icons:** Bootstrap Icons
- **Storage:** Browser LocalStorage (for experience management)
- **Hosting:** GitHub Pages ready

## 📂 Project Structure

```
├── index.html              # Homepage
├── about.html             # About page
├── experience.html        # Experience & career timeline
├── education.html         # Education background
├── certificate.html       # Certificates gallery
├── contact.html           # Contact page
├── Frontend.html          # Frontend services
├── Graphic.html           # Graphic design services
├── Blockchain.html        # Project details
├── codingshirt.html       # Project details
├── youtube.html           # Project details
│
├── assests/
│   ├── css/
│   │   └── styles.css     # Main stylesheet
│   ├── js/
│   │   ├── main.js        # Main scripts (typed effect, form handling)
│   │   ├── include.js     # Header/footer loader
│   │   ├── projects.js    # Project gallery
│   │   ├── certificates.js # Certificate gallery
│   │   └── experience.js  # Experience manager
│   ├── images/            # Images and assets
│   │   └── PDF/           # PDF storage for offers/letters
│   └── data/
│       ├── projects.json  # Project data
│       └── site.json      # Configuration
│
├── partials/
│   ├── header.html        # Responsive navbar
│   └── footer.html        # Footer
│
└── DEPLOYMENT_GUIDE.md    # Complete setup & deployment guide
```

## 🚀 Quick Start

### Local Development

```bash
# Navigate to project directory
cd your-portfolio-path

# Start local server
python -m http.server 8000

# Open in browser
# http://localhost:8000
```

### Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Professional portfolio"
git branch -M main
git remote add origin https://github.com/your-username/portfolio.git
git push -u origin main
```

Then enable GitHub Pages in your repository settings.

## 📊 Experience

- **Frontend Developer** (Jan 2024 - Feb 2026)
  - Responsive web interfaces with HTML5, CSS3, JavaScript
  - React components and optimization
  - Design collaboration and pixel-perfect UIs

- **Data Analyst** (Jan 2026 - Jun 2026)
  - SQL data analysis and Power BI dashboards
  - Tableau visualizations
  - Excel data modeling

## 🎯 Projects

1. **Professional Portfolio** - Personal portfolio showcase
2. **E-commerce Store** - Full-featured shopping platform
3. **Analytics Dashboard** - Real-time data visualization
4. **Task Management App** - Team collaboration tool
5. **Weather App** - Real-time weather with API integration
6. **Social Media Platform** - Full social network

## 💻 Skills

**Frontend:** HTML5, CSS3, JavaScript, React, Vue.js, Bootstrap  
**Backend:** Node.js, Express, MongoDB  
**Data:** SQL, Power BI, Tableau, Excel  
**Tools:** Git, GitHub, Stripe, Firebase  

## 📱 Responsive

- ✅ Mobile-first design
- ✅ Tablet optimization
- ✅ Desktop polish
- ✅ Touch-friendly interface

## 🔐 Privacy

- No analytics tracking by default
- LocalStorage only (client-side)
- Contact form uses your own endpoint

## 📝 Customization

### Update Projects
Edit `assests/data/projects.json` to add or update your project cards. Each project uses:
- `id`
- `title`
- `description`
- `image`
- `tags`
- `link`
- `github`
- `details`

### Change Portfolio Photo
Replace `assests/images/1.png` and `assests/images/2.png` with your own photo files, or update the image `src` values in `index.html`.

### Change Colors
Edit `assests/css/styles.css` - modify color variables:
- Primary: `#00e0ff`
- Secondary: `#00a5ff`
- Background: `#021024`

### Add a new project
Add a new object to `assests/data/projects.json`. Use the existing case studies as examples and set `link` to a dedicated detail page like `./portfolio-redesign.html`.

### Configure Contact Form
Update `assests/data/site.json` with your Formspree endpoint

### Add Experience
Use the "Add Experience" button on experience.html page

## 📞 Contact

- **Email:** prajwalpawshe63@gmail.com
- **Phone:** +91 95942 46000
- **LinkedIn:** [Prajwal Pawshe](https://www.linkedin.com/in/prajwal-pawshe-60a40a31a/)

## 📄 License

This portfolio template is open source and available under the MIT License.

## 🙏 Credits

- Bootstrap 5 - CSS Framework
- Bootstrap Icons - Icon Library
- Formspree - Contact form backend

---

**Last Updated:** May 31, 2026  
**Status:** ✅ Production Ready
