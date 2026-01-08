# Daffodil International University - Website Clone

A fully functional, modern React web application that replicates the design and UI of Daffodil International University's website (https://dev.daffodilvarsity.edu.bd/).

## 🎨 Features

- **Modern Design**: Premium UI with vibrant gradients, smooth animations, and glassmorphism effects
- **Fully Responsive**: Optimized for all devices (Mobile, Tablet, Desktop)
- **SEO Optimized**: Comprehensive meta tags for search engines and social media
- **Interactive Components**: Hover effects, dropdown menus, and smooth transitions
- **Performance Focused**: Built with Vite for lightning-fast development and production builds

## 🚀 Tech Stack

- **React 18** with TypeScript
- **Vite** - Next Generation Frontend Tooling
- **Lucide React** - Beautiful icon library
- **CSS Variables** - Comprehensive design system
- **Modern CSS** - Flexbox, Grid, Animations

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/babulhossenshuvo/Desktop/Uni
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173/`

## 🏗️ Project Structure

```
Uni/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Sticky navigation with dropdowns
│   │   ├── Header.css
│   │   ├── Hero.tsx            # Hero section with gradient background
│   │   ├── Hero.css
│   │   ├── Vision.tsx          # Vision section with interactive cards
│   │   ├── Vision.css
│   │   ├── Scholarship.tsx     # Scholarship section with animated circle
│   │   ├── Scholarship.css
│   │   ├── Events.tsx          # Events grid section
│   │   ├── Events.css
│   │   ├── Footer.tsx          # Comprehensive footer with newsletter
│   │   └── Footer.css
│   ├── App.tsx                 # Main application component
│   ├── App.css
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles and design system
├── index.html                 # HTML template with SEO tags
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Design System

### Color Palette
- **Primary**: `#034EA2` (DIU Blue)
- **Primary Dark**: `#011D3C` (Navy)
- **Accent**: `#00A8E8` (Light Blue)
- **Highlight**: `#FFD700` (Gold)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Sizes**: Responsive scale from 0.75rem to 3.75rem
- **Weights**: 300, 400, 500, 600, 700, 800, 900

### Spacing System
- Uses CSS variables for consistent spacing
- Scale: xs (0.25rem) to 4xl (6rem)

## 🌟 Key Components

### Header
- Sticky navigation bar
- Dropdown menus for each section
- Mobile-responsive hamburger menu
- Search functionality
- "Apply Now" CTA button

### Hero Section
- Full-viewport height
- Gradient background with overlay
- Animated statistics grid
- Dual CTA buttons
- Scroll indicator

### Vision Section
- Interactive cards with hover effects
- Icon-based navigation
- Call-to-action section
- Responsive grid layout

### Scholarship Section
- Dark themed section
- Animated SVG percentage circle
- Feature highlights
- Student testimonials
- Glassmorphism effects

### Events Section
- Grid layout for event cards
- Category badges
- Featured event highlighting
- Gradient backgrounds for visual appeal

### Footer
- Newsletter subscription
- Multi-column link organization
- Social media integration
- Contact information
- Scroll-to-top button

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🎯 SEO Features

- Comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card integration
- Semantic HTML structure
- Descriptive page title and description

## 🚀 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --color-primary: #034EA2;
  --color-primary-dark: #011D3C;
  /* ... more variables */
}
```

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `App.tsx`
3. Style it using the existing design system

## 📄 License

This is a demonstration project created for educational purposes.

## 🤝 Contributing

This is a clone/replica project. Feel free to use it as a template for your own university or educational institution website.

## 📞 Support

For questions or issues, please refer to the original Daffodil International University website at https://daffodilvarsity.edu.bd/

---

**Built with ❤️ using React + Vite**
