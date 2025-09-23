# Portfolio Website

A modern, responsive portfolio website for Computer Science & Engineering students. Built with HTML5, Tailwind CSS, and vanilla JavaScript.

## 🌟 Features

- **Fully Responsive Design** - Mobile-first approach, works on all devices
- **Dark/Light Mode** - Toggle between themes with system preference detection
- **Smooth Animations** - Fade-in effects and smooth transitions
- **Interactive Navigation** - Sticky navbar with smooth scrolling
- **Contact Form** - Functional contact form with EmailJS integration
- **Project Showcase** - Display your projects with images and links
- **Skills Section** - Responsive grid of technical skills
- **Resume Download** - PDF resume download functionality
- **SEO Optimized** - Meta tags and semantic HTML structure
- **Performance Optimized** - Fast loading and optimized images

## 🚀 Quick Start

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Customize** the content with your information
4. **Deploy** to your preferred hosting platform

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/             # Optional: images, icons, etc.
```

## 🎨 Customization

### Personal Information
Update the following in `index.html`:

1. **Name and Title** (Hero section)
2. **About section** - Bio, education, interests
3. **Projects** - Add your actual projects with real links
4. **Skills** - Update with your technical skills
5. **Contact information** - Email, phone, location
6. **Social media links** - LinkedIn, GitHub, etc.

### Styling
- The website uses **Tailwind CSS** for styling
- Custom CSS is included in the `<style>` section of `index.html`
- Colors and themes can be easily modified

### Contact Form Setup

#### Option 1: EmailJS (Recommended)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Replace the placeholder configuration in `script.js`:
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {...})
   ```

#### Option 2: Formspree
1. Sign up at [Formspree](https://formspree.io/)
2. Replace the form action in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

#### Option 3: Netlify Forms
1. Deploy to Netlify
2. Add `netlify` attribute to the form:
   ```html
   <form netlify name="contact" method="POST">
   ```

## 🎯 Sections Overview

### 1. Hero Section
- Eye-catching gradient background
- Name, title, and call-to-action buttons
- Animated floating elements

### 2. About Section
- Professional bio and story
- Education details
- Interests and highlights
- Statistics and achievements

### 3. Projects Section
- 5 featured projects with:
  - Project images/thumbnails
  - Descriptions and technologies used
  - GitHub and live demo links
  - Hover effects and animations

### 4. Skills Section
- Responsive grid of technical skills
- Icons and proficiency levels
- Hover animations

### 5. Resume Section
- Download button for PDF resume
- Professional presentation

### 6. Contact Section
- Contact information
- Functional contact form
- Social media links
- Success/error messages

## 🌙 Theme System

The website includes a sophisticated theme system:

- **System Preference Detection** - Automatically detects user's OS theme
- **Manual Toggle** - Users can switch between light/dark modes
- **Persistent Storage** - Theme preference is saved in localStorage
- **Smooth Transitions** - All theme changes are animated

## 📱 Responsive Design

- **Mobile First** - Designed for mobile devices first
- **Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Touch Friendly** - Optimized for touch interactions

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Select source branch
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to [Netlify](https://netlify.com)
2. Or connect your GitHub repository
3. Automatic deployments on code changes

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow the prompts

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📈 Performance Features

- **Lazy Loading** - Images load as needed
- **Optimized CSS** - Tailwind CSS for minimal bundle size
- **Efficient JavaScript** - Vanilla JS with no heavy frameworks
- **SEO Optimized** - Proper meta tags and semantic HTML

## 🎨 Customization Tips

### Adding New Projects
1. Copy an existing project card in the projects section
2. Update the image, title, description, and technologies
3. Add your GitHub and demo links

### Changing Colors
1. Modify the gradient backgrounds in the CSS
2. Update Tailwind color classes throughout the HTML
3. Ensure good contrast for accessibility

### Adding New Skills
1. Copy an existing skill card in the skills section
2. Update the icon, name, and proficiency level
3. Choose appropriate Font Awesome icons

## 🐛 Troubleshooting

### Contact Form Not Working
- Check EmailJS configuration
- Verify service and template IDs
- Check browser console for errors

### Theme Toggle Not Working
- Clear browser localStorage
- Check for JavaScript errors
- Ensure proper CSS classes are applied

### Mobile Menu Issues
- Check viewport meta tag
- Verify JavaScript event listeners
- Test on actual mobile devices

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out!

---

**Happy Coding! 🚀**
# Portfolio
