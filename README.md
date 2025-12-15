# Logistics Inventory Management System

A modern, client-side inventory management system with full CRUD operations, stock tracking, and real-time dashboard analytics.

## Features

- ✅ Product Management (Add, Edit, Delete, List)
- ✅ Stock Status Indicators (In Stock, Low Stock, Out of Stock)
- ✅ Reorder Alerts (when quantity < 10)
- ✅ Search & Filter (by name, category, stock status)
- ✅ Dashboard Statistics
- ✅ LocalStorage Persistence

## Deployment Options

### Option 1: Netlify (Recommended - Easiest)

1. **Drag & Drop Method:**
   - Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop this entire folder
   - Your site will be live instantly!

2. **Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy
   netlify deploy --prod
   ```

### Option 2: Vercel

1. **Vercel CLI:**
   ```bash
   npm install -g vercel
   vercel
   vercel --prod
   ```

2. **GitHub Integration:**
   - Push code to GitHub
   - Import project on [vercel.com](https://vercel.com)

### Option 3: GitHub Pages

1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and folder
4. Site will be available at `https://username.github.io/repository-name`

### Option 4: Surge.sh

```bash
npm install -g surge
surge
# Follow prompts to deploy
```

## Local Development

Simply open `index.html` in your browser or use a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`

## Files

- `index.html` - Main HTML structure
- `styles.css` - All styling
- `script.js` - Application logic and LocalStorage management

## Browser Support

Works on all modern browsers that support:
- LocalStorage API
- ES6 JavaScript features
- CSS Grid and Flexbox


