# Hayotov Abubakir - Frontend Developer Portfolio

A modern, fully responsive, and professionally designed portfolio website built with React, TypeScript, Tailwind CSS, and Vite.

## 🚀 Features

- **Multi-page Navigation**: Smooth navigation between Home, Projects, Skills, Experience, and Contact pages using React Router
- **Dark/Light Mode Toggle**: Theme switching with localStorage persistence
- **Responsive Design**: Mobile-first approach that works beautifully on all devices
- **Interactive Project Showcase**: Featured project with hover effects and project cards grid
- **Visual Skills Display**: Progress bars and categorized skill listing
- **Timeline Experience**: Interactive timeline of work, projects, and achievements
- **Contact Form**: Validation and email functionality (ready to configure)
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured data
- **Accessibility**: WCAG compliant with proper ARIA labels and focus management
- **Performance**: Optimized with Vite for fast loading and bundling
- **Smooth Animations**: CSS animations for better user experience

## 📋 Pages Included

1. **Home/About** - Hero section with professional summary and contact info
2. **Projects** - Showcase of 6+ projects with live demos and GitHub links
3. **Skills** - Visual representation of technical expertise with proficiency bars
4. **Experience** - Timeline of work experience and achievements
5. **Contact** - Contact form with validation and social media links

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3.3.6
- **Build Tool**: Vite (with Rolldown)
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **HTTP Client**: Axios
- **Deployment**: Vercel, Netlify, or any static hosting

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Local Development

1. **Clone or download the project**
   ```bash
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

   The portfolio will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   or
   ```bash
   yarn build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```
   or
   ```bash
   yarn preview
   ```

## 🔧 Configuration

### Update Personal Information

#### In `src/pages/Home.jsx`:
- Update name, bio, and contact information
- Modify social links and email

#### In `src/components/Navbar.jsx`:
- Change logo initials (currently "HA")
- Update navigation links if needed

#### In `src/pages/Projects.jsx`:
- Add/modify project entries in the `projects` array
- Update GitHub and live demo links

#### In `src/pages/Skills.jsx`:
- Modify skill categories and proficiency levels
- Update technology list

#### In `src/pages/Experience.jsx`:
- Update work experience entries
- Add/remove timeline items

### Configure Contact Form

The contact form is set up to use **Formspree** for free email submissions. To enable it:

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Get your form ID
4. Replace `YOUR_FORM_ID` in `src/pages/Contact.jsx` (line 82):
   ```javascript
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```

**Alternative**: Use Firebase Cloud Functions or your own backend API for email sending.

## 🎨 Customization

### Colors & Theme

Edit `tailwind.config.js` to change primary colors:
```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    // ... modify color palette
  },
},
```

### Animations

Custom animations are defined in:
- `src/App.css` - Custom keyframes
- `tailwind.config.js` - Animation utilities

### Typography

Tailwind CSS provides responsive typography classes:
- `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, etc.
- `font-light`, `font-normal`, `font-semibold`, `font-bold`

## 📱 Responsive Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## ♿ Accessibility Features

- Semantic HTML5 structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus visible outlines
- Color contrast compliance
- Alt text for images
- Form labels and validation messages

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Vercel will auto-detect it's a Vite app
5. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub account
5. Build command: `npm run build`
6. Publish directory: `dist`

### Deploy to GitHub Pages

1. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add deploy scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 SEO Best Practices

✅ Implemented:
- Title tags and meta descriptions
- Open Graph meta tags
- Structured semantic HTML
- Mobile responsiveness
- Fast loading times (Vite optimization)
- Proper header hierarchy
- Image alt attributes
- Canonical URLs
- XML Sitemap ready

## 🔐 Security

- No inline JavaScript
- Safe external link handling (`rel="noopener noreferrer"`)
- Secure hover states on links
- HTTPS enforced on production
- No sensitive data in code

## 📄 File Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   └── Footer.jsx          # Footer component
├── pages/
│   ├── Home.jsx            # Home/About page
│   ├── Projects.jsx        # Projects showcase
│   ├── Skills.jsx          # Skills with progress bars
│   ├── Experience.jsx      # Timeline experience
│   └── Contact.jsx         # Contact form
├── context/
│   └── ThemeContext.jsx    # Dark/Light mode context
├── App.jsx                 # Main app with routing
├── App.css                 # Custom app styles
├── index.css               # Tailwind imports
└── main.jsx                # Entry point
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Lucide Icons](https://lucide.dev)

## 🤝 Contributing

Feel free to fork and modify this portfolio template for your own use.

## 📧 Contact Information

- **Email**: hayotovabubakir@gmail.com
- **Phone**: +998 (91) 748-1820
- **Telegram**: @abucha_o8
- **LinkedIn**: [Abubakir Hayotov](https://www.linkedin.com/in/abubakir-hayotov-858a84366/)
- **GitHub**: [HayotovAbubakir](https://github.com/HayotovAbubakir)

## 📜 License

This portfolio template is open source and available under the MIT License.

## 🎉 Congratulations!

You now have a professional, fully functional portfolio website. Customize it, add your projects, and share it with the world!

---

**Last Updated**: February 2024
**Created by**: Hayotov Abubakir
