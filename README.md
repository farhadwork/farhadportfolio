# Jensen Omega Portfolio - HTML/CSS/JS Version

A modern, attractive portfolio website built with pure HTML, CSS, and JavaScript (no frameworks required!).

## 🚀 Features

- ✨ Pure HTML, CSS, JavaScript - No build tools needed
- 🎨 Modern gradient designs and animations
- 📱 Fully responsive design
- 🌟 Interactive hover effects
- 🔥 Animated background blobs
- 💫 Shimmer effects on tech stack
- 🎯 Active section highlighting in navbar
- ⚡ Counter animations for stats
- 🎭 Smooth scroll animations
- 📧 Contact form with validation

## 📦 Installation

No installation needed! Just open `index.html` in your browser.

### Option 1: Direct Browser
1. Double-click `index.html`
2. The website will open in your default browser

### Option 2: Local Server (Recommended)
For better performance, use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
npx http-server
```

**Using VS Code:**
Install "Live Server" extension and click "Go Live"

Then open: `http://localhost:8000`

## 📁 File Structure

```
portfolio-html/
├── index.html       # Main HTML file with all sections
├── styles.css       # All CSS styles and animations
├── script.js        # All JavaScript functionality
└── README.md        # This file
```

## 🎨 Customization Guide

### 1. Personal Information
Edit in `script.js`:
```javascript
// Update contact information
const contactInfo = [
    { icon: '📧', text: 'your.email@example.com', color: 'orange' },
    { icon: '🐙', text: 'github.com/yourusername', color: 'purple' },
    { icon: '💼', text: 'linkedin.com/in/yourusername', color: 'blue' }
];
```

### 2. Tech Stack
Modify the `techStack` array in `script.js`:
```javascript
const techStack = [
    { name: 'YourTech', icon: '🚀', color: 'from-orange-500 to-red-500' }
];
```

### 3. Projects
Update the `projects` array in `script.js`:
```javascript
const projects = [
    {
        title: 'Your Project',
        description: 'Project description',
        gradient: 'from-orange-500 to-pink-500',
        icon: '🚀',
        tags: ['Tech1', 'Tech2']
    }
];
```

### 4. Services
Modify the `services` array in `script.js`:
```javascript
const services = [
    { 
        icon: '💻',
        title: 'Your Service', 
        desc: 'Service description', 
        color: 'orange' 
    }
];
```

### 5. Stats
Update the `stats` array in `script.js`:
```javascript
const stats = [
    { num: '100', symbol: '+', label: 'Your Achievement' }
];
```

### 6. Colors
Change the color scheme in `index.html` or `styles.css`:
- Primary: `orange-500` (#f97316)
- Secondary: `pink-500` (#ec4899)
- Background: `slate-950` (#020617)

### 7. About Me Text
Edit the paragraph in the "About" section of `index.html`:
```html
<p class="text-slate-300 mb-12 leading-relaxed text-lg">
    Your about me text here...
</p>
```

### 8. Navigation Brand Name
Change in `index.html`:
```html
<div class="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
    Your Name
</div>
```

## 🎯 Key Features Explanation

### Smooth Scrolling
Clicking navigation links smoothly scrolls to sections.

### Active Section Highlighting
The current section is highlighted in the navbar as you scroll.

### Counter Animation
Stats numbers animate from 0 to their final value when scrolled into view.

### Mobile Responsive
Works perfectly on all screen sizes with a mobile menu.

### Form Validation
Contact form includes basic validation (can be extended).

### Intersection Observer
Elements fade in as they enter the viewport.

### Keyboard Navigation
Press ESC to close mobile menu.

## 🌐 Deployment

### GitHub Pages
1. Create a repository
2. Upload these files
3. Go to Settings > Pages
4. Select main branch
5. Your site will be live at `username.github.io/repo-name`

### Netlify
1. Drag and drop the folder to netlify.com
2. Your site is live instantly!

### Vercel
```bash
npm i -g vercel
vercel
```

### Any Web Host
Simply upload all files via FTP to your hosting provider.

## 🔧 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Mobile Support

Fully responsive and tested on:
- iOS Safari
- Chrome Mobile
- Samsung Internet
- Firefox Mobile

## ⚡ Performance Tips

1. **Images**: If you add images, optimize them first
2. **CDN**: Tailwind is loaded from CDN (consider downloading for production)
3. **Minify**: Minify CSS/JS for production
4. **Caching**: Enable browser caching on your server

## 🐛 Troubleshooting

**Issue**: Tailwind styles not loading
- **Solution**: Check internet connection (Tailwind loads from CDN)

**Issue**: Animations not working
- **Solution**: Clear browser cache and reload

**Issue**: Form not submitting
- **Solution**: Check console for errors, update the form handler in `script.js`

**Issue**: Mobile menu not closing
- **Solution**: Ensure JavaScript is enabled in browser

## 📝 License

MIT License - Feel free to use this for your own portfolio!

## 🤝 Contributing

Feel free to fork and modify for your own use!

## 📧 Contact

For questions or feedback, reach out through the contact form on the website.

## 🎉 Credits

Built with:
- HTML5
- CSS3
- JavaScript (ES6+)
- Tailwind CSS (via CDN)

---

Made with ❤️ by Jensen Omega
