# Silver Tree - Business Consulting Website

A modern, responsive business consulting website built with HTML5, CSS3, and vanilla JavaScript.

## 🚀 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Multi-Page Website**: Complete site with Home, Services, Case Studies, About, and Contact pages
- **Component-Based Architecture**: Modular HTML components for maintainability
- **Interactive Services Section**: Tabbed interface for different service offerings
- **Dynamic Testimonials**: Client testimonials with navigation slider
- **Case Studies Showcase**: Detailed portfolio of successful projects
- **Process Timeline**: Interactive 6-step business transformation timeline
- **Trust Badges**: Recognition and awards display
- **Call-to-Action**: Conversion-focused CTA sections
- **Social Links**: Integrated social media profiles
- **SEO Optimized**: Sitemap.xml and robots.txt included

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (Vanilla)**: Interactive elements and component loading
- **Alpine.js**: Lightweight JavaScript framework for reactivity
- **Google Fonts**: Poppins and DM Serif Display typography
- **Font Awesome**: Icon library
-**Unsplash**: High-quality stock images
- **Component System**: Modular HTML components with dynamic loading

## 🎨 Design Highlights

### Color Palette
- **Deep Plum**: `#664875` (Primary brand color)
- **Copper**: `#d9ac88` (Accent color)
- **Blue**: `#4e70af` (Secondary accent)
- **Powder Blue**: `#bdd4e0` (Light accent)
- **Light Text**: `#f7f5f3` (Background)
- **Dark Text**: `#160F1A` (Text)
- **Plum**: `#9b7eac` (Secondary brand)

### Key Features
- **Silver Tree Background**: Custom gradient overlay with brand imagery
- **Glass Morphism**: Frosted glass effects on help cards
- **Smooth Animations**: 1.5s transitions for elegant hover states
- **Responsive Grid**: Adaptive layouts for all screen sizes

## 📁 Project Structure

```
silver-tree-pro/
├── components/                  # Reusable HTML components
│   ├── nav.html                # Navigation component
│   ├── footer.html             # Footer component
│   ├── testimonial.html        # Testimonials component
│   └── cta.html                # Call-to-action component
├── src/                        # Source assets
│   ├── images/                 # All image assets
│   ├── js/
│   │   ├── components.js       # Component loading logic
│   │   └── main.js            # Main interactive functionality
│   └── style.css              # Main stylesheet
├── index.html                  # Home page
├── services.html              # Services page
├── case-studies.html          # Case studies page
├── about.html                 # About page
├── contact.html               # Contact page
├── sitemap.xml               # SEO sitemap
├── robots.txt                # SEO robots file
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- Local web server (optional, for development)

### Installation
1. Clone the repository:
   ```bash
   git clone git@github.com:cparisi1290/silver-tree.git
   cd silver-tree-pro
   ```

2. Open `index.html` in your browser or serve with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. Visit `http://localhost:8000` to view the website

### Development Notes
- Components are dynamically loaded via JavaScript
- All pages use the same navigation and footer components
- Images are located in `src/images/` directory
- Styles are in `src/style.css` with Tailwind CSS utilities

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 767px and below

## 🎯 Key Sections

### Home Page
- **Hero Section**: Compelling headline with value proposition and CTAs
- **Services Overview**: Four service offerings with hover effects
- **Who We Help**: Target audience cards with glass morphism design
- **About Section**: Brand storytelling with company mission
- **Trust Badges**: Recognition and awards showcase
- **Testimonials**: Client testimonials with navigation slider
- **CTA Section**: Email capture and conversion focus

### Services Page
- **Hero Section**: Service-focused landing with call-to-action
- **Tabbed Services**: Interactive interface for Consulting, VA Support, Recruiting, and Workshops
- **Process Timeline**: Interactive 6-step business transformation timeline
- **What Makes Us Different**: Unique value proposition showcase
- **Mobile Optimized**: Dedicated mobile layout for services

### Case Studies Page
- **Hero Section**: Portfolio-focused landing area
- **Case Study Grid**: Detailed project showcases with results
- **Success Metrics**: Quantified business outcomes
- **Client Testimonials**: Specific case study testimonials

### About Page
- **Company Story**: Detailed business background and mission
- **Team Information**: Leadership and expertise highlights
- **Values Section**: Core business principles
- **Contact Information**: Multiple contact methods

### Contact Page
- **Contact Form**: Interactive contact submission
- **Business Information**: Address, phone, email details
- **Social Links**: Comprehensive social media presence
- **Consultation CTA**: Direct booking integration

## 🔧 Customization

### Colors
Edit the Tailwind CSS configuration in each HTML file:
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'deep-plum': '#664875',
                'copper': '#d9ac88',
                'powder-blue': '#bdd4e0',
                'blue': '#4e70af',
                'light-text': '#f7f5f3',
                'dark-text': '#160F1A',
                'plum': '#9b7eac'
            }
        }
    }
}
```

### Images
Replace images in the `src/images/` directory:
- `hero-coffee-chat.jpg` - Home page hero image
- `services-hero.jpg` - Services page hero
- `case-studies.jpg` - Case studies hero
- `silver-tree-right.png` - Background decoration
- Service images for each offering
- Badge images for trust indicators

### Content
Edit text content directly in respective HTML files:
- Headlines and descriptions in each page
- Service offerings in services.html
- Navigation links in components/nav.html
- Footer content in components/footer.html
- Testimonial data in src/js/components.js

## 📊 Performance

- **Optimized Images**: Compressed for web delivery
- **Minimal JavaScript**: Vanilla JS for fast loading
- **CSS Optimization**: Efficient selectors and animations
- **Responsive Images**: Proper sizing for all devices

## 🔍 SEO

- **Semantic HTML5 Structure**: Proper heading hierarchy and semantic tags
- **Meta Tags**: Optimized titles, descriptions, and Open Graph data
- **Sitemap.xml**: Complete site structure for search engines
- **Robots.txt**: Search engine crawling instructions
- **Alt Text**: Descriptive text for all images
- **Clean URLs**: Search-friendly page structure
- **Fast Loading**: Optimized assets and minimal JavaScript

## 🌐 Deployment

### Static Hosting
The website can be deployed to any static hosting service:
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Enable in repository settings
- **Surge.sh**: `surge` command in project folder

### Custom Domain
Update the base URL if deploying to a custom domain:
```html
<base href="https://silvertree.pro/">
```

### Server Requirements
- Static file serving capability
- No server-side processing required
- Works with any web server (Apache, Nginx, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m "Add feature description"`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Website**: [Silver Tree Business Consulting](https://silvertree.pro)
- **Email**: silvertreebusinessconsulting@gmail.com
- **LinkedIn**: [Company LinkedIn](http://linkedin.com/in/ruth-aldana-ricketts-ma-business-owner-144693374)
- **Alignable**: [Alignable Profile](https://www.alignable.com/ellsworth-wi/ruth-aldana-ricketts-ma-2024-2025-local-business-of-the-year-2025-top-20-business?user=13368200)
- **Calendly**: [Schedule Consultation](https://calendly.com/mosaicbusinesssolutionsllc)

## 🙏 Acknowledgments

- **Tailwind CSS**: For utility-first CSS framework
- **Alpine.js**: For lightweight reactivity
- **Font Awesome**: For icon library
- **Google Fonts**: For beautiful typography
- **GitHub**: For version control and hosting

---

**Built with ❤️ by Flying Mouse Labs**
