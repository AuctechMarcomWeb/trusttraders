# Trust Trader - Marble & Stone Landing Page

## Overview
Yeh Trust Trader ka landing page hai jo React mein convert kiya gaya hai. Original HTML design ko modular React components mein tod diya gaya hai.

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx              # Main hero section with title and CTA
│   ├── Hero.css
│   ├── Products.jsx           # Products grid section
│   ├── Products.css
│   ├── Gallery.jsx            # Sample designs with tabs
│   ├── Gallery.css
│   ├── ComingSoon.jsx         # Coming soon announcement
│   ├── ComingSoon.css
│   ├── Contact.jsx            # Contact information
│   └── Contact.css
├── App.jsx                    # Main app component
├── App.css                    # Global styles
└── index.css                  # Base styles and fonts
```

## Components

### 1. **Hero Component**
- Main heading "Trust Trader"
- Tagline aur description
- "Enquire now" CTA button
- Interactive slab canvas (drag functionality ke liye ready)

### 2. **Products Component**
- 7 product categories:
  - Floor marble
  - Ceiling marble
  - Marble slabs
  - Granite
  - Marble and floor tiles
  - Marble temples
  - Handicrafts
- Responsive grid layout
- Hover effects

### 3. **Gallery Component**
- 3 tabs: Floor marble, Ceiling marble, Tiles
- Tab-based image gallery
- Placeholder images (actual images add karne ke liye ready)
- Responsive grid

### 4. **ComingSoon Component**
- Online catalogue announcement
- Gradient background
- Center-aligned content

### 5. **Contact Component**
- Phone number display
- Address display
- Icons with contact info

## Design Features

### Colors
- Primary Green: `#0d4d3d` (deep green)
- Primary Green Dark: `#0a3d30`
- Light Gray: `#f8f9fa`
- White: `#ffffff`

### Fonts
- **Marcellus** - Headings ke liye (serif)
- **Mukta** - Body text ke liye (sans-serif, 400, 500, 600 weights)

### Responsive Design
- Mobile-first approach
- Breakpoint: 768px
- Flexible grids
- Touch-friendly buttons

## Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Server
Server already running at: http://localhost:5174/

## Customization

### Images Add Karna
Gallery component mein placeholder images hain. Real images add karne ke liye:

1. Images ko `src/assets/` folder mein dalo
2. `Gallery.jsx` mein import karo:
   ```javascript
   import marble1 from './assets/marble1.jpg'
   ```
3. Gallery grid mein use karo

### Contact Details Update Karna
`Contact.jsx` file mein:
```javascript
<p>+91 XXXXX XXXXX</p>  // Phone number
<p>Your shop address, city</p>  // Address
```

### Interactive Slab Canvas
Hero section mein canvas element hai jo drag-to-rotate functionality ke liye ready hai. 3D marble slab visualization add karne ke liye:
- Three.js library use kar sakte ho
- Canvas API se 2D rotation implement kar sakte ho
- Ya phir simple image rotation bhi implement kar sakte ho

## Features to Add (Optional)

1. **Image Gallery**
   - Actual marble/stone images
   - Lightbox functionality
   - Image zoom

2. **Contact Form**
   - Enquiry form
   - Email integration
   - WhatsApp integration

3. **3D Marble Viewer**
   - Three.js implementation
   - Interactive marble rotation
   - Texture mapping

4. **Animations**
   - Scroll animations
   - Fade-in effects
   - Smooth transitions

5. **SEO Optimization**
   - Meta tags
   - Structured data
   - Open Graph tags

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Notes
- Fonts Google Fonts se load ho rahe hain
- Responsive design mobile aur desktop dono ke liye optimized hai
- All components self-contained hain with their own CSS
- Easy to modify and extend

## Next Steps
1. Real images add karo
2. Contact details update karo
3. Interactive canvas implement karo (optional)
4. Backend integration for enquiry form (optional)
5. Deploy karo (Vercel/Netlify)
