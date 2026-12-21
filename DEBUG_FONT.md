# Font & Color Debug Guide

## Issue
"Trust Trader" heading faded/transparent dikhai de raha hai

## Root Cause
Dark mode preference browser mein active ho sakta hai, jisse:
- `--ink` color `#e8ece9` (light) set ho jata hai
- Light background par light text invisible lagta hai

## Solutions

### Solution 1: Force Light Theme (Quick Fix)
Add this to `index.html` or `index.css`:

```css
:root {
  color-scheme: light;
}
```

### Solution 2: Check Browser Settings
1. Open Chrome/Edge DevTools (F12)
2. Go to "Rendering" tab
3. Find "Emulate CSS media feature prefers-color-scheme"
4. Set to "light"

### Solution 3: Manual Color Override
In `Hero.css`, explicitly set colors:

```css
.hero-section h1 {
  color: #e8ece9 !important; /* Force white on dark canvas */
}
```

## Current Setup

### CSS Variables
```css
/* Light mode (default) */
--bg: #eef0ef  (light stone)
--ink: #17302a (dark green)

/* Dark mode (auto-detected) */
--bg: #101b18  (dark)
--ink: #e8ece9 (light/white)
```

### How It Works
1. Browser detects system dark mode preference
2. CSS automatically switches colors
3. Hero canvas creates dark background
4. Text should be light (#e8ece9) on dark background

## Check Current State

Run in browser console:
```javascript
// Check if dark mode is active
window.matchMedia('(prefers-color-scheme: dark)').matches

// Check computed color of h1
getComputedStyle(document.querySelector('h1')).color

// Check CSS variable value
getComputedStyle(document.documentElement).getPropertyValue('--ink')
```

## Test Steps

1. **Open** http://localhost:5174/
2. **Check** h1 color in DevTools
3. **If faded**: Dark mode is active but canvas background is not rendering
4. **Solution**: Wait for canvas to fully render OR force light mode

## Expected Behavior

**Light Mode** (System):
- Background: Light (#eef0ef)
- Text: Dark (#17302a)
- Result: Dark text on light background ✅

**Dark Mode** (System):
- Background: Dark (#101b18)
- Text: Light (#e8ece9)
- Canvas: Dark with slabs
- Result: Light text on dark canvas ✅

## Current Status

✅ Fonts loaded (Marcellus, Mukta)
✅ CSS variables defined
✅ Dark mode support enabled
⚠️ Canvas might be loading slowly
⚠️ Text visibility depends on canvas rendering

## Quick Fix

If text still not visible, add to `Hero.css`:

```css
.hero-section {
  /* Ensure text is visible on canvas */
  color: #fff !important;
}

.hero-section h1 {
  color: #fff !important;
  text-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
```

This forces white text with shadow for visibility on any background.
