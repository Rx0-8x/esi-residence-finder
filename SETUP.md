# ESI Residences - Setup Instructions

## Project Overview

A modern, responsive website for listing university residences near ESI Rabat, Morocco. Built with React, TypeScript, Tailwind CSS, and Vite.

## Features

✅ **Homepage** with hero section and featured residences
✅ **Residences listing page** with advanced filters (distance, price, room type, amenities)
✅ **Individual residence detail pages** with photo galleries and interactive maps
✅ **FAQ page** with common questions about student housing
✅ **Contact page** with inquiry form
✅ **Bilingual support** - French & Arabic language toggle
✅ **Smooth animations** throughout the site
✅ **Fully responsive** design (desktop, tablet, mobile)
✅ **SEO optimized** with proper meta tags
✅ **Interactive maps** using Leaflet & OpenStreetMap

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui
- **Maps**: Leaflet & React-Leaflet with OpenStreetMap
- **Animations**: CSS animations + Framer Motion
- **Routing**: React Router v6
- **Form Handling**: React Hook Form with Zod validation

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:8080`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── assets/              # Images and static files
│   ├── hero-residence.jpg
│   ├── room-single.jpg
│   ├── common-area.jpg
│   └── residence-exterior.jpg
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Hero.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── ResidenceCard.tsx
│   ├── ResidenceMap.tsx
│   ├── Filters.tsx
│   └── LanguageToggle.tsx
├── contexts/           # React contexts
│   └── LanguageContext.tsx
├── data/               # Static data
│   └── residences.ts   # 4 residence listings
├── pages/              # Page components
│   ├── Index.tsx
│   ├── Residences.tsx
│   ├── ResidenceDetail.tsx
│   ├── FAQ.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── types/              # TypeScript type definitions
│   └── residence.ts
├── App.tsx            # Main app component with routing
└── index.css          # Global styles & design system
```

## Available Residences

The site includes detailed information for 4 residences:

1. **Bayt Al Maârifa** (2.5 km from ESI) - 2,500-4,500 MAD/month
2. **Fondation Hassan II** (3.8 km from ESI) - 1,800-3,500 MAD/month
3. **Résidence Souissi** (1.8 km from ESI) - 2,800-5,000 MAD/month
4. **Résidence Moulay Ismail** (2.2 km from ESI) - 2,000-3,800 MAD/month

## Customization Guide

### Adding New Residences

Edit `src/data/residences.ts` and add new residence objects following the existing structure:

```typescript
{
  id: "unique-id",
  name: "Residence Name",
  nameAr: "اسم الإقامة",
  address: "Full address",
  addressAr: "العنوان الكامل",
  coordinates: [latitude, longitude],
  distanceFromESI: 2.5,
  priceRange: { min: 2000, max: 4000 },
  roomTypes: [
    { type: "Single Room", price: 2500, available: true }
  ],
  // ... other fields
}
```

### Updating Colors & Design

The design system is defined in:
- `src/index.css` - CSS variables and custom utilities
- `tailwind.config.ts` - Tailwind theme extensions

To change primary color, update the `--primary` HSL values in both light and dark modes.

### Adding New Languages

1. Add the language code to the `Language` type in `src/types/residence.ts`
2. Update the `LanguageContext` to support the new language
3. Add translations to all text using the `t()` function

### Customizing Animations

Animations are defined in:
- `src/index.css` - Custom keyframes and utility classes
- `tailwind.config.ts` - Animation configurations

## Performance Optimization

- ✅ Images are lazy-loaded by default
- ✅ Code splitting via React Router
- ✅ Optimized CSS with Tailwind's purge feature
- ✅ Smooth CSS animations instead of heavy JS libraries
- ✅ Responsive images with proper sizing

## SEO Best Practices

- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy (single H1 per page)
- ✅ Meta tags (title, description, OG, Twitter)
- ✅ Alt text for all images
- ✅ Canonical URLs
- ✅ Mobile-friendly viewport settings
- ✅ Clean, crawlable URLs

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Option 1: Lovable (Recommended)

1. Click "Publish" in the Lovable interface
2. Your site will be live at `yoursite.lovable.app`
3. Connect a custom domain in project settings if desired

### Option 2: Vercel

```bash
npm run build
vercel --prod
```

### Option 3: Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Option 4: GitHub Pages

Add to `vite.config.ts`:
```typescript
base: '/your-repo-name/'
```

Then:
```bash
npm run build
# Upload dist/ folder to gh-pages branch
```

## Environment Variables

This project doesn't require any environment variables. Maps use OpenStreetMap which is free and doesn't need API keys.

## Troubleshooting

### Map not displaying
- Ensure Leaflet CSS is imported in the component
- Check browser console for errors
- Verify coordinates are in [latitude, longitude] format

### Images not loading
- Verify image paths in `src/data/residences.ts`
- Ensure images are imported as ES6 imports
- Check if images exist in `src/assets/`

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Contributing

To add new features or fix bugs:

1. Create a new branch
2. Make your changes
3. Test thoroughly on mobile and desktop
4. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.

## Support

For questions or issues, visit the contact page or email: info@esiresidences.ma

---

Built with ❤️ for ESI Rabat students
