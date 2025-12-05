# 🚀 Deployment Instructions

Follow these steps to deploy your Korean Phrase Guide to GitHub Pages.

---

## ✅ Prerequisites

Before you start, make sure you have:

- [x] A GitHub account (free) - Create at https://github.com/join if needed
- [x] The project built successfully (`npm run build` completed)
- [x] All changes committed to git

---

## 📋 Step-by-Step Deployment

### Step 1: Create GitHub Repository

1. **Go to GitHub:**
   - Visit https://github.com/new
   - Or click "+" in top right → "New repository"

2. **Repository Settings:**
   - **Repository name:** `korean-phrase-guide` (or your preferred name)
   - **Description:** "Korean Travel Phrase Guide - PWA for offline use"
   - **Visibility:** Public (required for free GitHub Pages)
   - **DO NOT** check "Initialize this repository with:"
     - Don't add README
     - Don't add .gitignore
     - Don't add license
   - Click **"Create repository"**

3. **Copy the Repository URL:**
   - You'll see a URL like: `https://github.com/YOUR-USERNAME/korean-phrase-guide.git`
   - Keep this page open

---

### Step 2: Update Repository Name in Config (If Different)

If you chose a different repository name than `korean-phrase-guide`:

1. **Open** `vite.config.js`
2. **Update** the `base` property to match your repo name:
   ```javascript
   base: '/your-actual-repo-name/',
   ```
3. **Save** the file
4. **Rebuild:**
   ```bash
   npm run build
   ```

If you used `korean-phrase-guide`, skip this step!

---

### Step 3: Push to GitHub

Open Terminal and run these commands:

```bash
# Navigate to your project directory
cd "/Users/danu/Desktop/Korean speaking guide"

# Add all files to git
git add .

# Create initial commit
git commit -m "Initial commit: Korean Phrase Guide PWA"

# Rename branch to main (if needed)
git branch -M main

# Add GitHub as remote (replace YOUR-USERNAME and your-repo-name!)
git remote add origin https://github.com/YOUR-USERNAME/korean-phrase-guide.git

# Push to GitHub
git push -u origin main
```

**Replace** `YOUR-USERNAME` with your actual GitHub username!

---

### Step 4: Deploy to GitHub Pages

```bash
# Deploy to GitHub Pages
npm run deploy
```

This command:
- Builds the production bundle
- Creates a `gh-pages` branch
- Pushes built files to that branch
- Takes about 10-30 seconds

**Expected output:**
```
Published
```

---

### Step 5: Enable GitHub Pages

1. **Go to your GitHub repository**
   - `https://github.com/YOUR-USERNAME/korean-phrase-guide`

2. **Click "Settings"** (top menu, rightmost tab)

3. **Click "Pages"** (left sidebar, under "Code and automation")

4. **Configure GitHub Pages:**
   - **Source:** "Deploy from a branch"
   - **Branch:** Select `gh-pages`
   - **Folder:** Select `/ (root)`
   - Click **"Save"**

5. **Wait 1-2 minutes**
   - GitHub is building your site
   - Refresh the page

6. **Get your URL:**
   - You'll see: "Your site is live at `https://YOUR-USERNAME.github.io/korean-phrase-guide/`"
   - Click to visit!

---

## 🎉 You're Live!

Your Korean Phrase Guide is now online at:
```
https://YOUR-USERNAME.github.io/korean-phrase-guide/
```

### Test It:
1. ✅ Visit the URL
2. ✅ Test all features work
3. ✅ Try on your iPhone
4. ✅ Add to Home Screen
5. ✅ Test offline mode (airplane mode)

---

## 📱 Next Steps

### Generate PWA Icons (Optional but Recommended)

1. **Visit** https://realfavicongenerator.net/
2. **Upload** an image:
   - Korean flag emoji screenshot
   - Or blue background with "KR" text
3. **Generate** all icon sizes
4. **Download** the icons package
5. **Place** these files in `public/icons/`:
   - `icon-192x192.png`
   - `icon-512x512.png`
   - `icon-180x180.png`
6. **Rebuild and deploy:**
   ```bash
   npm run deploy
   ```

---

## 🔄 Making Updates Later

Whenever you add new phrases or make changes:

```bash
# 1. Make your changes to src/main.jsx

# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Add new phrases for [category]"
git push

# 4. Deploy
npm run deploy
```

**Changes go live in 1-2 minutes!**

---

## 📧 Share Your URL

### Update Documentation:

**In README.md:**
- Replace `[YOUR-GITHUB-USERNAME]` with your actual username
- Replace `[YOUR-URL]` with your actual GitHub Pages URL

**In USER_GUIDE.md:**
- Same replacements

**In SHARING_GUIDE.md:**
- Same replacements

**Then commit and push:**
```bash
git add README.md USER_GUIDE.md SHARING_GUIDE.md
git commit -m "Update URLs with actual GitHub Pages link"
git push
npm run deploy
```

---

## ❓ Troubleshooting

### "Permission denied" when pushing to GitHub

**Solution:**
- GitHub requires authentication
- Set up SSH keys: https://docs.github.com/en/authentication
- Or use Personal Access Token: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token

### GitHub Pages shows 404

**Possible causes:**
1. GitHub Pages not enabled
   - Check Settings → Pages
   - Verify `gh-pages` branch selected

2. Wrong base URL in `vite.config.js`
   - Must match repository name exactly
   - Example: repo name `korean-guide` → base: `/korean-guide/`

3. Not enough time passed
   - Wait 2-3 minutes after first deployment
   - Refresh browser

### App works locally but not on GitHub Pages

**Check:**
1. **Base URL** in `vite.config.js` matches repo name
2. **Rebuild** after changing base URL: `npm run build`
3. **Redeploy**: `npm run deploy`
4. **Clear browser cache** and try again

### Service Worker not working

**Verify:**
- GitHub Pages provides HTTPS (required for Service Workers)
- Open browser DevTools → Application → Service Workers
- Look for registration errors
- Try unregistering and refreshing

### Icons not showing

**Check:**
1. Icon files exist in `public/icons/`
2. File names match exactly:
   - `icon-192x192.png`
   - `icon-512x512.png`
   - `icon-180x180.png`
3. Paths in `manifest.json` are correct
4. Rebuild and redeploy

---

## 🎯 Success Checklist

After deployment, verify:

- [ ] Website loads at your GitHub Pages URL
- [ ] All 8 categories show phrases
- [ ] Search works
- [ ] Favorites can be toggled
- [ ] Pronunciation guide shows/hides
- [ ] Emergency section accessible
- [ ] Can "Add to Home Screen" on iPhone
- [ ] App works in airplane mode after first visit
- [ ] Service Worker registered (check DevTools)
- [ ] No console errors

---

## 📖 Additional Resources

- **GitHub Pages Docs:** https://pages.github.com/
- **GitHub Help:** https://docs.github.com/
- **Vite Deployment:** https://vitejs.dev/guide/static-deploy.html
- **PWA Guide:** https://web.dev/progressive-web-apps/

---

## 🎊 Congratulations!

You've successfully deployed your Korean Phrase Guide!

**Share it with friends:** See SHARING_GUIDE.md for templates

**Maintain it easily:** Just edit → commit → `npm run deploy`

**Enjoy helping travelers communicate in Korea! 🇰🇷**

---

## 💡 Pro Tips

### Custom Domain (Optional)

Want `koreanphrases.com` instead of `username.github.io/korean-phrase-guide`?

1. Buy domain from registrar (Namecheap, Google Domains, etc.)
2. Add CNAME file to `public/` with your domain
3. Update DNS settings at your registrar
4. Update `base` in `vite.config.js` to `'/'`
5. Rebuild and redeploy

See: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

### Analytics (Optional)

Track usage with privacy-respecting analytics:
- Plausible Analytics
- Simple Analytics
- Fathom Analytics

Add tracking code to `index.html`

### Backup

Your code is backed up on GitHub automatically!

Clone to any computer:
```bash
git clone https://github.com/YOUR-USERNAME/korean-phrase-guide.git
```

---

**Happy Deploying! 🚀**
