# Quick Start Guide - aapka-lawyer.in Website

## 🚀 Getting Started in 3 Steps

### Step 1: Open the Website
Simply double-click `index.html` to open it in your default web browser.

### Step 2: Test the Features
- Click on navigation links to scroll to different sections
- Fill out the contact form and submit to see validation
- Resize your browser to see the responsive design
- On mobile view, click the hamburger menu icon

### Step 3: Customize (Optional)
- Update contact number: Search for `9802981010` and replace
- Change colors: Edit CSS variables in `assets/css/style.css`
- Modify content: Edit text in `index.html`

## 🌐 View Locally with a Server

For the best experience, run a local server:

```bash
# Using Python 3 (recommended)
python -m http.server 8000

# Then open: http://localhost:8000
```

## 📱 Test Responsive Design

### Desktop Browser Testing
1. Open in Chrome/Firefox
2. Press F12 to open DevTools
3. Click the device toolbar icon (or Ctrl+Shift+M)
4. Select different devices (iPhone, iPad, etc.)

### Mobile Device Testing
1. Find your computer's local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Start local server as shown above
3. On mobile, navigate to `http://YOUR-IP:8000`

## ✅ Features to Test

- [ ] Navigation menu (desktop and mobile)
- [ ] Contact form submission
- [ ] Form validation (try submitting empty fields)
- [ ] FAQ accordion (click questions to expand)
- [ ] Smooth scrolling between sections
- [ ] Scroll to top button (appears after scrolling down)
- [ ] Hover effects on buttons and cards
- [ ] Responsive layout on different screen sizes

## 🎨 Quick Customization Tips

### Change Primary Color
In `assets/css/style.css`, line 16:
```css
--color-primary: #1e40af;  /* Change this hex code */
```

### Update Company Name
In `index.html`, line 27:
```html
<a href="#home" class="nav__logo">aapka-lawyer.in</a>
```

### Modify Phone Number
Search and replace `+91 88515 04573` throughout the files.

## 🚀 Deploy to Web

### Option 1: GitHub Pages (Free)
1. Create GitHub account
2. Create new repository "aapka-lawyer"
3. Upload all files
4. Go to Settings > Pages
5. Select main branch > Save
6. Your site: `https://yourusername.github.io/aapka-lawyer`

### Option 2: Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the aapka-lawyer folder
3. Site goes live instantly
4. Get a free URL like `aapka-lawyer.netlify.app`

### Option 3: Traditional Hosting
1. Get web hosting (Hostinger, Bluehost, etc.)
2. Upload files via FTP/File Manager
3. Access via your domain

## 📞 Need Help?

Contact: +91 88515 04573

## 🎯 Next Steps

1. **Add Real Images**: Replace SVG placeholder in hero section
2. **Backend Integration**: Connect form to email or database
3. **Google Analytics**: Add tracking code if needed
4. **SEO**: Update meta tags with your information
5. **Domain**: Connect a custom domain (aapka-lawyer.in)

---

**Enjoy your new website! 🎉**

