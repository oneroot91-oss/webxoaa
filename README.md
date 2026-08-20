# Shefin X Roshan - Professional Portfolio

A modern, premium personal portfolio website built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

**Portfolio for:** Shefin X Roshan | BCA Student | Entrepreneur | Founder of SXR

## 🎨 Design Features

- **Red & Black Color Scheme** - Professional, dramatic styling
- **Elegant Typography** - Playfair Display for headings, Poppins for body
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Smooth Animations** - Framer Motion transitions throughout
- **Professional Layout** - Text on left, hero image on right
- **Multiple Sections** - Services, Projects, Skills, Experience, Gallery, Contact

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion 10
- **Language:** TypeScript
- **Icons:** React Icons
- **CSS Processor:** PostCSS with Autoprefixer

## 📦 Installation

### Prerequisites
- Node.js 18+ (or 20+)
- npm or yarn package manager

### Setup

```bash
# Clone the repository
git clone https://github.com/oneroot91-oss/webxoaa.git
cd webxoaa

# Switch to portfolio branch
git checkout shefin-portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Building & Deployment

### Local Build

```bash
npm run build
npm run start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

1. Push to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

## 📁 Project Structure

```
src/
├── pages/
│   ├── index.tsx          # Main page
│   ├── _app.tsx           # App wrapper
│   └── _document.tsx      # Document setup
├── components/
│   ├── Navbar.tsx         # Navigation
│   ├── Hero.tsx           # Hero section
│   ├── Services.tsx       # Services showcase
│   ├── Projects.tsx       # Projects portfolio
│   ├── Skills.tsx         # Skills display
│   ├── Experience.tsx     # Experience timeline
│   ├── Gallery.tsx        # Gallery showcase
│   ├── Contact.tsx        # Contact form
│   └── Footer.tsx         # Footer
└── styles/
    └── globals.css        # Global styles

public/
├── images/
│   ├── hero-portrait.jpg
│   ├── project-*.jpg
│   └── gallery-*.jpg
└── favicon.svg
```

## 🎯 Sections

### Hero Section
- Eye-catching introduction
- Main portrait image
- Stats cards (BCA, Featured Projects)
- Call-to-action buttons
- Social media links

### Services
- Web Development
- Graphic Design
- Video Editing
- Photo Editing
- Cybersecurity
- Digital Branding

### Projects
- Featured work showcase
- Project descriptions
- Tech tags
- Demo and code links

### Skills
- Technology skills
- Creative skills
- Business skills
- Personal interests

### Experience
- Work experience
- Education
- Achievements
- Timeline format

### Gallery
- Visual portfolio
- Photography
- Design work
- Video content

### Contact
- Contact form
- Phone number
- Email
- Location
- Social media links

## 🎨 Customization

### Add Your Images

Create `public/images/` folder and add:
```
hero-portrait.jpg          (Main hero image)
project-1.jpg through project-4.jpg
gallery-1.jpg through gallery-6.jpg
```

### Update Content

Edit the components in `src/components/` to customize:
- Text content
- Social media links
- Project descriptions
- Contact information

### Modify Colors

Edit `tailwind.config.js` to change:
- Primary color (red-600 → #dc2626)
- Secondary color (black → #000000)
- Font families

## 📱 Responsive Design

- **Mobile:** Optimized for small screens
- **Tablet:** Medium screen adjustments
- **Desktop:** Full experience with animations

## ⚡ Performance

- Image optimization via Next.js
- Code splitting and lazy loading
- Smooth animations with GPU acceleration
- SEO optimized
- Fast page load times

## 🔧 Configuration

### postcss.config.js
Configured for Tailwind CSS 3 with Autoprefixer

### next.config.js
Optimized for production with SWC minification

### tsconfig.json
Strict TypeScript configuration with path aliases

### tailwind.config.js
Custom theme with brand colors and typography

## 📝 Philosophy

**Think Different. Learn Continuously. Build Fearlessly. Create Beautifully. Dream Bigger.**

*SXR - Built with Vision. Designed with Purpose. Driven by Ambition.*

## 📄 License

MIT License - Feel free to use as inspiration for your own portfolio.

## 👤 About

**Shefin X Roshan**
- BCA Student
- Entrepreneur & Founder of SXR
- Technology, Cybersecurity & Design Specialist
- Location: India

### Connect
- Instagram: [@shefinxroshan](https://instagram.com/shefinxroshan)
- Facebook: [Shefin X Roshan](https://facebook.com/shefinxroshan)
- Email: contact@shefinxroshan.com

---

**Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion**
