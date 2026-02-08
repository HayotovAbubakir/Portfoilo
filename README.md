# Hayotov Abubakir - Frontend Developer Portfolio 🚀

A modern, fully responsive, and professionally designed portfolio website built with React, TypeScript, Tailwind CSS, and Vite.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.6-06B6D4?style=flat&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## ✨ Features

✅ **Multi-page Navigation** with React Router  
✅ **Dark/Light Mode Toggle** with localStorage persistence  
✅ **Fully Responsive Design** (Mobile, Tablet, Desktop)  
✅ **6+ Interactive Project Cards** with live demos  
✅ **Visual Skills Display** with progress bars  
✅ **Timeline Experience** component  
✅ **Contact Form** with validation  
✅ **SEO Optimized** with meta tags  
✅ **WCAG Accessible** with proper ARIA labels  
✅ **Smooth Animations** and transitions  
✅ **Performance Optimized** with Vite  

## 🚀 Quick Start

### Installation

```bash
# 1. Navigate to project directory
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📋 Pages

| Page | Purpose |
|------|---------|
| **Home** | Hero section with bio and contact info |
| **Projects** | 6 project showcase with featured project |
| **Skills** | Visual tech stack with proficiency levels |
| **Experience** | Timeline of work and achievements |
| **Contact** | Contact form and social links |

## 🛠️ Tech Stack

- **React 19.2** - UI Framework
- **React Router v6** - Navigation
- **Tailwind CSS 3.3** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **Axios** - HTTP Client

## 🎨 Customization

### Update Personal Info

1. **Home Page** (`src/pages/Home.jsx`):
   - Name, bio, and social links

2. **Projects** (`src/pages/Projects.jsx`):
   - Add/edit project entries
   - Update GitHub and demo links

3. **Skills** (`src/pages/Skills.jsx`):
   - Modify proficiency levels
   - Change skill categories

4. **Experience** (`src/pages/Experience.jsx`):
   - Update timeline items
   - Add achievements

### Colors & Theme

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // Change primary color
    600: '#0284c7',
    // ...
  },
}
```

### Contact Form Setup

Configure Formspree for email:
1. Visit [formspree.io](https://formspree.io)
2. Create a form and get your form ID
3. Update `src/pages/Contact.jsx` line 82:
```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl, 2xl
- Touch-friendly interactive elements
- Optimized images and typography

## ♿ Accessibility

- ✅ Semantic HTML5
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Color contrast compliance
- ✅ Alt text on images

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub, then:
# 1. Go to vercel.com
# 2. Import repository
# 3. Deploy!
```

### Netlify

```bash
# Build: npm run build
# Publish directory: dist
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   └── Contact.jsx
├── context/
│   └── ThemeContext.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 📞 Contact

- **Email**: hayotovabubakir@gmail.com
- **Phone**: +998 (91) 748-1820
- **Telegram**: [@abucha_o8](https://t.me/abucha_o8)
- **LinkedIn**: [Abubakir Hayotov](https://www.linkedin.com/in/abubakir-hayotov-858a84366/)
- **GitHub**: [HayotovAbubakir](https://github.com/HayotovAbubakir)

## 📄 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)

## 📜 License

MIT License - Feel free to use this template for your portfolio!

## 🙏 Acknowledgments

Built with ❤️ using modern web technologies.

---

**Last Updated**: February 2024  
**Portfolio**: [View Live](https://abubakir-portfolio.vercel.app)
