# PWA Icons

PWA icons are required for the "Add to Home Screen" feature on iOS and Android.

## Required Sizes

You need the following icon sizes:
- 192x192px (Android)
- 512x512px (Android)
- 180x180px (iOS)

## How to Generate Icons

### Option 1: Online Generator (Recommended)
1. Visit https://realfavicongenerator.net/
2. Upload an image with the Korean flag (🇰🇷) or a simple blue background with KR text
3. Generate all sizes
4. Download and place in this `/public/icons/` directory

### Option 2: Manual Creation
1. Create a 512x512px canvas with blue background (#2563eb)
2. Add Korean flag emoji or "KR" text in white
3. Export as `icon-512x512.png`
4. Resize to create:
   - `icon-192x192.png`
   - `icon-180x180.png`

### Option 3: Use Provided Template
You can use any image editor (Photoshop, Figma, Canva) to create:
- Square canvas
- Blue gradient background (#2563eb to #4f46e5)
- Korean flag emoji 🇰🇷 centered
- Export at required sizes

## File Names

Place the following files in this directory:
- `icon-192x192.png`
- `icon-512x512.png`
- `icon-180x180.png`

## Testing Without Icons

The PWA will still work without icons, but users will see a generic browser icon when adding to home screen. For testing purposes, you can proceed without icons and add them later.
