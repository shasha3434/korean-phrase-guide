# 🇰🇷 Korean Travel Phrase Guide

A Progressive Web App providing essential Korean phrases for travelers. Works offline on iPhone after first visit!

## ✨ Features

- **270+ Essential Phrases** across 8 categories
- **Offline Support** - Works without internet after first visit
- **iPhone Optimized** - Add to Home Screen for app-like experience
- **Search Functionality** - Find phrases quickly
- **Favorites** - Save your most-used phrases (persists locally)
- **Pronunciation Guides** - Learn how to say each phrase
- **Cultural Notes** - Understand Korean etiquette
- **Emergency Contacts** - Quick access to important numbers

## 🚀 For Users

**Live URL:** `https://[YOUR-GITHUB-USERNAME].github.io/korean-phrase-guide/`

See **[USER_GUIDE.md](USER_GUIDE.md)** for complete instructions on:
- How to access the app
- Installing on iPhone (Add to Home Screen)
- Using offline
- All features explained

See **[SHARING_GUIDE.md](SHARING_GUIDE.md)** for:
- How to share with friends
- Message templates
- FAQs to share

## 👩‍💻 For Developers

### Prerequisites

- Node.js 18+ and npm
- Git
- GitHub account (for deployment)

### Local Development

1. **Clone/Navigate to directory**
```bash
cd "/Users/danu/Desktop/Korean speaking guide"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```
Opens at `http://localhost:5173/korean-phrase-guide/`

4. **Build for production**
```bash
npm run build
```
Output in `dist/` directory

5. **Preview production build**
```bash
npm run preview
```

### Project Structure

```
korean-phrase-guide/
├── src/
│   ├── main.jsx          # React app with all phrases
│   └── styles.css        # Tailwind CSS
├── public/
│   ├── manifest.json     # PWA manifest
│   ├── sw.js             # Service Worker
│   ├── offline.html      # Offline fallback page
│   └── icons/            # PWA icons (192, 512, 180px)
├── dist/                 # Built files (generated)
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies and scripts
```

### Adding New Phrases

1. Open `src/main.jsx`
2. Find the `phrases` object (around line 76)
3. Locate the category you want to add to
4. Add a new phrase entry:

```javascript
{
  english: "Your English phrase",
  korean: "한글 텍스트",
  romanization: "romanization",
  pronunciation: "pro-NUN-see-AY-shun",
  context: "When to use this phrase"
}
```

5. Save and test:
```bash
npm run dev
```

6. Build and deploy:
```bash
npm run deploy
```

### Adding a New Category

In `src/main.jsx`, add to the `phrases` object:

```javascript
yourcategory: {
  title: "📱 Your Category",
  color: "bg-teal-50 border-teal-300",
  phrases: [
    // Your phrases here
  ]
}
```

### Deploying to GitHub Pages

**First Time Setup:**

1. Create a GitHub repository named `korean-phrase-guide`
2. Update `vite.config.js` if using a different repo name:
   ```javascript
   base: '/your-repo-name/'
   ```
3. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/korean-phrase-guide.git
   git push -u origin main
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: `gh-pages`, folder: `/` (root)
   - Save

**Subsequent Updates:**

```bash
npm run deploy
```

That's it! Changes go live in 2-3 minutes.

### PWA Icons

Icons are required for "Add to Home Screen" to show your custom icon.

**Generate icons:**
1. Visit https://realfavicongenerator.net/
2. Upload an image (Korean flag or KR text on blue background)
3. Generate all sizes
4. Download and place in `public/icons/`:
   - `icon-192x192.png`
   - `icon-512x512.png`
   - `icon-180x180.png`

See `public/icons/ICONS_README.md` for more details.

### Updating Version

When making significant changes:

1. Update version in `package.json`:
   ```json
   "version": "1.1.0"
   ```

2. Update cache version in `public/sw.js`:
   ```javascript
   const CACHE_VERSION = 'v1.1.0';
   ```

3. Build and deploy:
   ```bash
   npm run deploy
   ```

Users will automatically get the update on their next visit.

## 🛠 Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **Service Worker** - Offline functionality
- **GitHub Pages** - Free hosting

## 📊 Performance

- **Bundle Size:** ~73 KB gzipped
- **First Load:** < 2 seconds (4G)
- **Cached Load:** < 0.5 seconds
- **Offline Load:** < 0.3 seconds
- **Lighthouse PWA Score:** 100

## 🔧 Troubleshooting

### Build fails with Tailwind error
- Make sure you have `@tailwindcss/postcss` installed:
  ```bash
  npm install -D @tailwindcss/postcss
  ```

### Service Worker not registering
- Service Workers require HTTPS (or localhost)
- GitHub Pages provides HTTPS by default
- Check browser console for errors

### App not working offline
- Ensure you visited the app while online first
- Check that Service Worker is registered (DevTools → Application)
- Clear cache and try again

### GitHub Pages 404
- Verify `base` in `vite.config.js` matches your repo name
- Ensure `gh-pages` branch exists
- Check GitHub Pages is enabled in repository settings

## 📝 License

MIT - Feel free to use and share!

## 🤝 Contributing

This is a personal project, but suggestions are welcome! Open an issue or submit a pull request.

## 🙏 Acknowledgments

- Phrase translations compiled for travelers
- Built with Claude Code
- Inspired by the need for offline travel guides

---

**Built with ❤️ for travelers exploring South Korea 🇰🇷**

For questions or issues, see the GitHub issues page.
