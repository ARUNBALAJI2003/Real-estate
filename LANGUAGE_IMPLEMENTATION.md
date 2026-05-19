# Language Translation Implementation Guide

## Overview
This real estate website now supports **English** and **French** translations. The implementation uses a centralized translations file and language state management via React hooks.

## Files Modified

### 1. `/lib/translations.ts` (NEW FILE)
Contains all English and French translations organized by section:
- Navbar
- Hero Section
- Properties/Listings
- Property Modals
- About Section
- Services
- Property Categories
- Why Choose Us
- Testimonials
- Gallery
- CTA Banner
- Contact Section
- Map Section
- Footer

### 2. `/app/page.tsx` (MODIFIED)
**Changes made:**
- ✅ Added `Globe` icon to imports from lucide-react
- ✅ Imported translations: `import { translations, Language } from "@/lib/translations"`
- ✅ Updated `Navbar` component to accept `language` and `onLanguageChange` props
- ✅ Added language switcher dropdown in desktop navbar
- ✅ Added mobile language selector in mobile menu
- ✅ Updated main `HomePage` export to include language state
- ✅ All components now receive `language` prop

## How Language Switching Works

### 1. State Management
```typescript
const [language, setLanguage] = useState<Language>('en');
```
The main HomePage maintains the language state and passes it down to all child components.

### 2. Language Prop Passing
```typescript
<Navbar 
  onOpenListings={openListings} 
  language={language}
  onLanguageChange={setLanguage}
/>
<Hero language={language} {...otherProps} />
<FeaturedProperties language={language} {...otherProps} />
// ... all other components
```

### 3. Using Translations in Components
```typescript
function MyComponent({ language }: { language: Language }) {
  const t = translations[language];
  
  return (
    <div>
      <h1>{t.section.property}</h1>
      <p>{t.section.description}</p>
    </div>
  );
}
```

## Language Switcher UI

### Desktop Version
- Located in top-right of navbar
- Shows current language: "EN" or "FR"
- Clicking opens dropdown with both language options
- Flag emojis: 🇬🇧 for English, 🇫🇷 for French

### Mobile Version
- Language selector appears in mobile menu
- Two buttons side-by-side: "🇬🇧 EN" and "🇫🇷 FR"
- Currently active language is highlighted with gold gradient
- Smooth transitions between language selections

## Component Updates Needed

To complete the integration, update each component function to:

### Step 1: Add language prop to function signature
```typescript
// Before
function Hero({ onSearch, onOpenListings }: {...}) {

// After
function Hero({ 
  onSearch, 
  onOpenListings,
  language 
}: { 
  onSearch: (filters: SearchFilters) => void; 
  onOpenListings: () => void;
  language: Language;
}) {
```

### Step 2: Create translation reference
```typescript
const t = translations[language];
```

### Step 3: Replace hardcoded text with translations
```typescript
// Before
<h1>Discover Your Dream Luxury Home</h1>

// After
<h1>{t.hero.title}</h1>
```

## All Text References for Translation

### Navbar Section
- `t.navbar.home` - "Home"
- `t.navbar.properties` - "Properties"
- `t.navbar.about` - "About"
- `t.navbar.services` - "Services"
- `t.navbar.testimonials` - "Testimonials"
- `t.navbar.contact` - "Contact"
- `t.navbar.exclusiveListings` - "Exclusive Listings"
- `t.navbar.getStarted` - "Get Started"

### Hero Section
- `t.hero.title` - "Discover Your Dream Luxury Home"
- `t.hero.subtitle` - Subtitle text
- `t.hero.searchByLocation` - "Search by Location"
- `t.hero.propertyType` - "Property Type"
- `t.hero.priceRange` - "Price Range"
- `t.hero.searchNow` - "Search Now"
- `t.hero.allTypes` - "All Types"
- `t.hero.anyPrice` - "Any Price"
- `t.hero.villa` - "Villa"
- `t.hero.apartment` - "Apartment"
- `t.hero.penthouse` - "Penthouse"
- `t.hero.mansion` - "Mansion"
- `t.hero.luxury5M` - "$5M - $10M"
- `t.hero.luxury10M` - "$10M - $25M"
- `t.hero.luxury25MPlus` - "$25M+"

### Properties Section
- `t.properties.featured` - "Featured Properties"
- `t.properties.browseAll` - "Browse All Properties"
- `t.properties.filters` - "Filters"
- `t.properties.properties` - "Properties Found"
- `t.properties.beds` - "Beds"
- `t.properties.baths` - "Baths"
- `t.properties.sqft` - "Sq Ft"
- `t.properties.viewDetails` - "View Details"
- `t.properties.clearFilters` - "Clear Filters"
- `t.properties.noProperties` - "No properties found..."
- `t.properties.location` - "Location"

### Property Modal
- `t.propertyModal.details` - "Property Details"
- `t.propertyModal.beds` - "Bedrooms"
- `t.propertyModal.baths` - "Bathrooms"
- `t.propertyModal.area` - "Area"
- `t.propertyModal.location` - "Location"
- `t.propertyModal.price` - "Price"
- `t.propertyModal.description` - "Description"
- `t.propertyModal.amenities` - "Amenities"
- `t.propertyModal.schedule` - "Schedule a Tour"
- `t.propertyModal.close` - "Close"

### About Section
- `t.about.title` - "About Prestige Estates"
- `t.about.subtitle` - Subtitle
- `t.about.description` - Main description
- `t.about.ourStory` - "Our Story"
- `t.about.storyText` - Story paragraph
- `t.about.ourMission` - "Our Mission"
- `t.about.missionText` - Mission text
- `t.about.ourValues` - "Our Values"
- `t.about.valuesText` - Values text

### Services Section
- `t.services.title` - "Our Services"
- `t.services.subtitle` - Subtitle
- `t.services.luxury.title` - "Luxury Property Sales"
- `t.services.luxury.description` - Description
- `t.services.management.title` - "Property Management"
- `t.services.management.description` - Description
- `t.services.investment.title` - "Investment Advisory"
- `t.services.investment.description` - Description
- `t.services.consulting.title` - "Real Estate Consulting"
- `t.services.consulting.description` - Description

### Property Categories
- `t.categories.title` - "Property Categories"
- `t.categories.subtitle` - Subtitle
- `t.categories.residentialVillas.title`
- `t.categories.residentialVillas.description`
- `t.categories.modernApartments.title`
- `t.categories.modernApartments.description`
- `t.categories.penthouseResidences.title`
- `t.categories.penthouseResidences.description`
- `t.categories.countryEstates.title`
- `t.categories.countryEstates.description`

### Why Choose Us
- `t.whyChooseUs.title` - "Why Choose Prestige Estates"
- `t.whyChooseUs.subtitle` - Subtitle
- `t.whyChooseUs.experience.title`
- `t.whyChooseUs.experience.description`
- `t.whyChooseUs.portfolio.title`
- `t.whyChooseUs.portfolio.description`
- `t.whyChooseUs.service.title`
- `t.whyChooseUs.service.description`
- `t.whyChooseUs.market.title`
- `t.whyChooseUs.market.description`

### Testimonials Section
- `t.testimonials.title` - "What Our Clients Say"
- `t.testimonials.subtitle` - Subtitle

### Gallery Section
- `t.gallery.title` - "Gallery Showcase"
- `t.gallery.subtitle` - Subtitle

### CTA Banner
- `t.ctaBanner.title` - "Ready to Find Your Dream Property?"
- `t.ctaBanner.subtitle` - Subtitle
- `t.ctaBanner.contactUs` - "Contact Us Today"
- `t.ctaBanner.exploreListings` - "Explore Listings"

### Contact Section
- `t.contact.title` - "Get In Touch"
- `t.contact.subtitle` - Subtitle
- `t.contact.name` - "Full Name"
- `t.contact.email` - "Email Address"
- `t.contact.message` - "Message"
- `t.contact.phone` - "Phone Number"
- `t.contact.send` - "Send Message"
- `t.contact.sending` - "Sending..."
- `t.contact.success` - "Message sent successfully!"
- `t.contact.error` - "Failed to send message..."
- `t.contact.contactInfo` - "Contact Information"
- `t.contact.location` - "Location"
- `t.contact.hours` - "Business Hours"
- `t.contact.workingDays` - "Mon - Fri: 9:00 AM - 6:00 PM"
- `t.contact.weekend` - "Sat - Sun: By Appointment"

### Map Section
- `t.map.title` - "Visit Us"
- `t.map.subtitle` - Subtitle

### Footer
- `t.footer.company` - "Company"
- `t.footer.properties` - "Properties"
- `t.footer.about` - "About"
- `t.footer.contact` - "Contact"
- `t.footer.resources` - "Resources"
- `t.footer.guides` - "Buyer's Guides"
- `t.footer.faq` - "FAQ"
- `t.footer.legal` - "Legal"
- `t.footer.privacy` - "Privacy Policy"
- `t.footer.terms` - "Terms of Service"
- `t.footer.rights` - "All rights reserved"
- `t.footer.followUs` - "Follow Us"

## Example: Updating the Hero Component

### Before (Original Code)
```typescript
function Hero({ onSearch, onOpenListings }: { 
  onSearch: (filters: SearchFilters) => void; 
  onOpenListings: () => void;
}) {
  return (
    <section className="min-h-screen relative...">
      <div className="absolute...">
        <h1 className="text-5xl font-bold text-white mb-6">
          Discover Your Dream Luxury Home
        </h1>
        <p className="text-xl text-white/80 mb-12">
          Explore exclusive properties...
        </p>
        <label className="text-sm font-semibold text-foreground">
          Search by Location
        </label>
        // ... more code
      </div>
    </section>
  );
}
```

### After (With Translation)
```typescript
function Hero({ 
  onSearch, 
  onOpenListings,
  language
}: { 
  onSearch: (filters: SearchFilters) => void; 
  onOpenListings: () => void;
  language: Language;
}) {
  const t = translations[language];
  
  return (
    <section className="min-h-screen relative...">
      <div className="absolute...">
        <h1 className="text-5xl font-bold text-white mb-6">
          {t.hero.title}
        </h1>
        <p className="text-xl text-white/80 mb-12">
          {t.hero.subtitle}
        </p>
        <label className="text-sm font-semibold text-foreground">
          {t.hero.searchByLocation}
        </label>
        // ... more code with translations
      </div>
    </section>
  );
}
```

## Persistence (Optional Enhancement)

To persist the user's language choice, you can add localStorage:

```typescript
const [language, setLanguage] = useState<Language>(() => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('preferredLanguage');
    return (saved as Language) || 'en';
  }
  return 'en';
});

const handleLanguageChange = (lang: Language) => {
  setLanguage(lang);
  if (typeof window !== 'undefined') {
    localStorage.setItem('preferredLanguage', lang);
  }
};
```

## Adding More Languages

To add a new language (e.g., Spanish):

1. Add translation object in `/lib/translations.ts`:
```typescript
export const translations = {
  en: { ... },
  fr: { ... },
  es: {  // Add new language
    navbar: {
      home: 'Inicio',
      properties: 'Propiedades',
      // ... etc
    },
    // ... all other sections
  },
};
```

2. Update Language type:
```typescript
export type Language = 'en' | 'fr' | 'es';
```

3. Update language selector in Navbar:
```typescript
<button onClick={() => onLanguageChange('es')}>
  🇪🇸 Español
</button>
```

## Testing Translation

1. Click the language selector in the navbar
2. Choose between "🇬🇧 English" and "🇫🇷 Français"
3. All visible text should change language instantly
4. Refresh the page - language should persist (if localStorage is implemented)

## Browser Support

The translation implementation uses:
- React Hooks (useState, useEffect) - Supported in modern browsers
- CSS custom properties for styling
- ES6+ features

All modern browsers (Chrome, Firefox, Safari, Edge) are fully supported.

## Performance Notes

- Translations are loaded as a static object, no extra API calls
- Language switching is instant (synchronous state update)
- No external dependencies required beyond existing libraries
- Minimal bundle size impact

## Future Enhancements

1. **RTL Support**: Add support for right-to-left languages (Arabic, Hebrew)
2. **Language Detection**: Auto-detect user's browser language
3. **More Languages**: Add Spanish, German, Italian, Portuguese, etc.
4. **Translation Management**: Use a headless CMS for easier translation updates
5. **i18n Library**: Migrate to next-i18n-router for advanced features
